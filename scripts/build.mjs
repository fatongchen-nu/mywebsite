import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { resolve, relative, dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { entries as originalWork, profile } from '../content/portfolio.mjs';
import { selectedWork } from '../content/selected-work.mjs';

const entries = [...originalWork, ...selectedWork];

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = resolve(root, 'dist');
const navigation = [
  ['Home', ''], ['Research', 'research/'], ['Projects', 'projects/'],
  ['Playground', 'playground/'], ['Leadership', 'entrepreneurship/'], ['About', 'about/']
];
const listing = {
  research: ['Research', 'I’m curious about how people form opinions, what they choose to share, and how technology shapes both.'],
  projects: ['Selected Projects', 'I’ve built tools for teachers, designed apps and prototypes, and worked with data from online stores and grocery trips.'],
  playground: ['Playground', 'This is where I put the games, experiments, and short videos I make for fun.'],
  entrepreneurship: ['Entrepreneurship & Leadership', 'I co-founded a healthcare AI startup and started a comedy club at Ohio State.']
};
const site = process.env.SITE_URL ? new URL(process.env.SITE_URL.replace(/\/?$/, '/')) : null;
const escape = (value) => String(value).replace(/[&<>"']/g, (character) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const routeFor = (entry) => `${entry.group}/${entry.slug}/`;
const urlFrom = (from, to) => {
  const page = !to || to.endsWith('/');
  const destination = !site && page ? to + 'index.html' : to;
  const result = posix.relative('/' + from, '/' + destination);
  return !result ? './' : result + (site && page ? '/' : '');
};

function contacts() {
  return [
    ['Email', 'mailto:' + profile.email],
    ...(profile.linkedin ? [['LinkedIn', profile.linkedin]] : [])
  ].map(([label, link]) => `<a href="${escape(link)}">${label} <span aria-hidden="true">↗</span></a>`).join('');
}

function layout(route, title, description, body) {
  const href = (to) => escape(urlFrom(route, to));
  const active = route ? route.split('/')[0] + '/' : '';
  const fullTitle = route ? `${title} · ${profile.name}` : `${profile.name} · Personal Research & Creative Portfolio`;
  const canonical = site ? escape(new URL(route, site).href) : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(fullTitle)}</title>
<meta name="description" content="${escape(description)}">
<meta property="og:title" content="${escape(fullTitle)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:type" content="${route && route.split('/').length > 2 ? 'article' : 'website'}">
${canonical ? `<link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}">` : ''}
<link rel="icon" href="${href('assets/favicon.svg')}" type="image/svg+xml">
<link rel="stylesheet" href="${href('assets/site.css')}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${href('')}" aria-label="Fatong Chen, home"><span class="brand-mark" aria-hidden="true">FC</span><span>Fatong Chen</span></a>
    <nav class="nav" aria-label="Main navigation">${navigation.map(([label, dest]) =>
      `<a href="${href(dest)}"${active === dest ? ` aria-current="${route === dest ? 'page' : 'true'}"` : ''}>${label}</a>`).join('')}</nav>
  </div>
</header>
<main id="main" tabindex="-1">${body}</main>
<footer class="site-footer"><div class="wrap footer-inner">
  <div><a class="footer-name" href="${href('')}">${escape(profile.name)}</a><p>Research &amp; creative work</p></div>
  <nav class="contact-links" aria-label="Contact links">${contacts()}</nav>
</div></footer>
</body>
</html>
`;
}

function row(entry, from, heading, thumbnails) {
  const image = thumbnails && entry.media?.[0];
  return `<li class="work-row${image ? ' with-thumb' : ''}">
  ${image ? `<div class="work-thumb">${artwork(image, from, true)}</div>` : ''}
  <div class="work-meta"><span class="label">${escape(entry.role)}</span><span>${escape(entry.institution || entry.status)}</span></div>
  <div class="work-summary"><${heading}><a href="${escape(urlFrom(from, routeFor(entry)))}">${escape(entry.title)}</a></${heading}><p>${escape(entry.summary)}</p></div>
  <span class="row-arrow" aria-hidden="true">↗</span>
</li>`;
}

function collection(items, from, heading = 'h3', thumbnails = false) {
  return `<ul class="works">${items.map((entry) => row(entry, from, heading, thumbnails)).join('')}</ul>`;
}

const bySlug = (slug) => entries.find((entry) => entry.slug === slug);

function artwork(media, from, decorative = false) {
  return `<img src="${escape(urlFrom(from, 'assets/work/' + media.file))}" alt="${decorative ? '' : escape(media.alt)}" width="${media.width}" height="${media.height}" loading="lazy" decoding="async">`;
}

function figure(media, from) {
  return `<figure class="project-figure${media.height > media.width * 1.35 ? ' portrait-figure' : ''}"><a class="image-link" href="${escape(urlFrom(from, 'assets/work/' + media.file))}" aria-label="${escape('Open full-size image: ' + media.alt)}">${artwork(media, from)}</a><figcaption>${escape(media.caption)}</figcaption></figure>`;
}


function projectMedia(media, from) {
  const figures = media.map((item) => figure(item, from)).join('');
  if (media.length < 2 || media.some((item) => item.height <= item.width * 1.35)) return figures;
  return `<div class="portrait-gallery">${figures}</div>`;
}

function feature(entry, from, heading = 'h3') {
  return `<article class="feature">
    <a href="${urlFrom(from, routeFor(entry))}">
      ${entry.media?.[0]
        ? `<div class="feature-image">${artwork(entry.media[0], from)}</div>`
        : `<div class="feature-image feature-tile"><dl>${entry.tile.stats.map(([value, label]) => `<div><dt>${escape(value)}</dt><dd>${escape(label)}</dd></div>`).join('')}</dl></div>`}
      <${heading}>${escape(entry.title)} <span aria-hidden="true">↗</span></${heading}>
    </a>
    <p>${escape(entry.summary)}</p>
  </article>`;
}

function home() {
  const featuredResearch = ['algorithms-as-an-audience', 'calling-the-platforms-ai', 'political-and-moral-expression', 'content-versus-delivery', 'household-shopping-decline'].map(bySlug);
  return layout('', 'Home', 'The research and creative portfolio of Fatong Chen, spanning consumer behavior, software, and independent experiments.', `
<section class="hero"><div class="wrap hero-layout">
  <p class="label hero-label">Personal Research &amp; Creative Portfolio</p>
  <h1>Fatong <em>(Moria)</em> Chen <span class="hero-native" lang="zh-CN">${escape(profile.nameZh)}</span></h1>
  <p class="hero-degree">B.A. in Data Science</p>
  <p class="hero-bio">I’m interested in how people figure out what they like and how what they share changes depending on who’s listening.</p>
  <div class="hero-links"><a class="button" href="${urlFrom('', 'research/')}">Explore research <span aria-hidden="true">↗</span></a><a class="text-link" href="${urlFrom('', 'projects/')}">See projects <span aria-hidden="true">↗</span></a></div>
</div></section>
<section class="wrap section">
  <div class="section-heading"><h2>Selected research</h2><a class="text-link" href="${urlFrom('', 'research/')}">All research <span aria-hidden="true">↗</span></a></div>
  ${collection(featuredResearch, '')}
</section>
<section class="work-band"><div class="wrap section">
  <div class="section-heading"><h2>Selected work</h2><a class="text-link" href="${urlFrom('', 'projects/')}">All projects <span aria-hidden="true">↗</span></a></div>
  <div class="feature-grid">${['voice-journal', 'consumer-behavior-videos', 'chichu-comedy-club'].map((id) => feature(bySlug(id), '')).join('')}</div>
</div></section>`);
}

const categories = {
  projects: [
    ['education', 'Education', ['classroom-tools']],
    ['product-design', 'Product & Accessibility', ['voice-journal', 'visualguide', 'helo', 'digital-closet', 'meal-analysis']],
    ['data-analytics', 'Data & Analytics', ['ga4-funnel-analytics', 'household-shopping-decline', 'retail-analytics']],
    ['ai-tools', 'AI Tools & Skills', ['research-radar', 'custom-ai-skills']]
  ],
  playground: [
    ['games', 'Games & Interactive Experiments', ['a-small-world', 'trust-fund-baby', 'doomsday-diner', 'stockpile-survival', 'pick-one-battle', 'trust-lab']],
    ['creative-work', 'Short Videos', ['consumer-behavior-videos', 'ai-cat-videos']]
  ]
};

function categorizedIndex(group, route) {
  const sections = categories[group];
  const slugs = sections.flatMap(([, , ids]) => ids);
  const groupEntries = entries.filter((entry) => entry.group === group);
  if (slugs.length !== groupEntries.length || groupEntries.some((entry) => !slugs.includes(entry.slug))) {
    throw new Error(`Every ${group} entry must appear in one category.`);
  }
  const otherPage = group === 'projects'
    ? `<a class="text-link" href="${urlFrom(route, 'playground/')}#games">Games &amp; creative work <span aria-hidden="true">↗</span></a>`
    : `<a class="text-link" href="${urlFrom(route, 'projects/')}">Tools &amp; applied projects <span aria-hidden="true">↗</span></a>`;
  return `<div class="wrap section archive categorized-index">
    <nav class="category-nav" aria-label="Browse by category">
      ${sections.map(([id, title]) => `<a class="text-link" href="#${id}">${escape(title)}</a>`).join('')}
      ${otherPage}
    </nav>
    ${sections.map(([id, title, ids]) => `<section class="category-section" id="${id}">
      <h2>${escape(title)}</h2>
      ${collection(ids.map(bySlug), route, 'h3', true)}
    </section>`).join('')}
  </div>`;
}

function indexPage(group, title, description) {
  const route = group + '/';
  const groupEntries = entries.filter((entry) => entry.group === group);
  if (group === 'research') groupEntries.push(bySlug('household-shopping-decline'));
  return layout(route, title, description, `
<section class="page-intro"><div class="wrap"><h1>${escape(title)}</h1><p>${escape(description)}</p></div></section>
${categories[group] ? categorizedIndex(group, route) : `<section class="wrap section archive" aria-label="${escape(title)} entries">${collection(groupEntries, route, 'h2')}</section>`}`);
}

function resultTable(results) {
  return `<table class="result-table">
    <caption>${escape(results.label)}</caption>
    <tbody>${results.rows.map(([label, value]) => `<tr><th scope="row">${escape(label)}</th><td>${escape(value)}</td></tr>`).join('')}</tbody>
  </table>`;
}

function processFigure(process) {
  return `<figure class="process">
    <figcaption>${escape(process.label)}</figcaption>
    <ol>${process.steps.map((step) => `<li>${escape(step)}</li>`).join('')}</ol>
  </figure>`;
}

function detail(entry) {
  const route = routeFor(entry);
  const groupTitle = navigation.find(([, dest]) => dest === entry.group + '/')[0];
  const paths = entry.sections.map(([title, prose], index) => ({
    title, prose, id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '') + '-' + (index + 1)
  }));
  const relatedEntries = {
    'classroom-tools': 'educational-captions', 'voice-journal': 'ai-digital-twins',
    'household-shopping-decline': 'retail-analytics', 'ga4-funnel-analytics': 'retail-analytics',
    'retail-analytics': 'household-shopping-decline', 'a-small-world': 'doomsday-diner',
    'doomsday-diner': 'stockpile-survival', 'stockpile-survival': 'doomsday-diner', 'trust-fund-baby': 'doomsday-diner',
    'algorithms-as-an-audience': 'calling-the-platforms-ai',
    'calling-the-platforms-ai': 'algorithms-as-an-audience'
  };
  const related = bySlug(relatedEntries[entry.slug]);
  const media = entry.media ?? [];
  return layout(route, entry.title, entry.summary, `
<article>
  <header class="page-intro detail-intro"><div class="wrap">
    <a class="text-link breadcrumb" href="${urlFrom(route, entry.group + '/')}"><span aria-hidden="true">←</span> ${groupTitle}</a>
    <div class="label detail-role">${escape(entry.role)}${entry.year ? ` · ${escape(entry.year)}` : ''}</div>
    <h1>${escape(entry.title)}</h1><p>${escape(entry.summary)}</p>
  </div></header>
  <div class="wrap detail-layout">
    <aside class="detail-aside" aria-label="Project information">
      <dl class="facts">
        <div><dt>Status</dt><dd>${escape(entry.status)}</dd></div>
        ${entry.institution ? `<div><dt>Institution</dt><dd>${escape(entry.institution)}</dd></div>` : ''}
        ${entry.topics?.length ? `<div><dt>Topics</dt><dd>${entry.topics.map(escape).join(' · ')}</dd></div>` : ''}
      </dl>
      ${paths.length > 1 ? `<nav class="contents" aria-label="On this page"><p class="label">On this page</p>
        ${paths.map(({ title, id }) => `<a href="#${id}">${escape(title)}</a>`).join('')}
      </nav>` : ''}
    </aside>
    <div class="article-copy">
      ${projectMedia(media.filter((item) => !item.section), route)}
      ${entry.links?.length ? `<div class="artifact-links" aria-label="Project artifacts">${entry.links.map(({ label, asset, href }) => `<a class="text-link" href="${escape(asset ? urlFrom(route, asset) : href)}">${escape(label)} <span aria-hidden="true">↗</span></a>`).join('')}</div>` : ''}
      ${paths.map(({ title, prose, id }) => `<section id="${id}"><h2>${escape(title)}</h2>${(Array.isArray(prose) ? prose : [prose]).map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}${entry.results?.section === title ? resultTable(entry.results) : ''}${entry.process?.section === title ? processFigure(entry.process) : ''}${projectMedia(media.filter((item) => item.section === title), route)}</section>`).join('')}
      ${related ? `<div class="related"><p class="label">Related work</p><a class="text-link" href="${escape(urlFrom(route, routeFor(related)))}">${escape(related.title)} <span aria-hidden="true">↗</span></a></div>` : ''}
    </div>
  </div>
</article>`);
}

function about() {
  return layout('about/', 'About', 'Fatong Chen’s interests in consumer behavior, language, and technology.', `
<section class="page-intro"><div class="wrap"><h1>What I’m curious about</h1><p>I’m Fatong Chen, and I go by Moria, too.</p></div></section>
<div class="wrap about-layout section">
  <div class="article-copy">
    <p>I’m interested in the gap between what people express and what they privately think. Someone might give feedback differently depending on who asked, or click on something because they want to teach an algorithm what to recommend. I want to understand how people make those choices and whether expressing a preference can change it.</p>
    <p>I started in computer science and engineering at Ohio State and earned a B.A. in Data Science at Northwestern. As a research assistant at Columbia and Kellogg, I’ve worked on projects involving feedback, political expression, and how well AI-generated responses represent individuals. I’m interested in combining behavioral experiments with ways to make sense of open-ended language and other messy data.</p>
  </div>
  <aside class="about-sidebar"><h2>Research interests</h2><ul>${profile.interests.map((value) => `<li>${escape(value)}</li>`).join('')}</ul><h2>Methods</h2><ul>${profile.methods.map((value) => `<li>${escape(value)}</li>`).join('')}</ul></aside>
</div>`);
}

const pages = new Map([
  ['', home()],
  ...Object.entries(listing).map(([group, [title, description]]) => [group + '/', indexPage(group, title, description)]),
  ...entries.map((entry) => [routeFor(entry), detail(entry)]),
  ['about/', about()]
]);

if (pages.size !== entries.length + Object.keys(listing).length + 2) throw new Error('Portfolio routes must be unique.');
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(resolve(root, 'assets'), resolve(dist, 'assets'), { recursive: true });
await writeFile(resolve(dist, '.nojekyll'), '');
if (site) {
  const locations = [...pages.keys()].map((route) => `  <url><loc>${escape(new URL(route, site).href)}</loc></url>`);
  await writeFile(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations.join('\n')}\n</urlset>\n`);
}
for (const [route, html] of pages) {
  const file = resolve(dist, route, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
const previousGamesRoute = 'playground/game-sketches/';
const gamesIndex = urlFrom(previousGamesRoute, 'playground/') + '#games';
const previousGamesPath = resolve(dist, previousGamesRoute, 'index.html');
await mkdir(dirname(previousGamesPath), { recursive: true });
await writeFile(previousGamesPath, `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${escape(gamesIndex)}">
<title>Games &amp; Interactive Experiments</title></head>
<body><p><a href="${escape(gamesIndex)}">Browse games and interactive experiments</a></p></body></html>`);
console.log(`Built ${pages.size} pages and one redirect in ${relative(root, dist)}/`);
