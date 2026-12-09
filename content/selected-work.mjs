export const selectedWork = [
  {
    group: 'projects', slug: 'classroom-tools', title: 'Classroom Toolkit',
    role: 'Education and product design', status: 'Working local tools and templates', year: '2026',
    summary: 'TeacherDesk manages rosters and schedules offline. The toolkit also includes a classroom pet system, interactive history lessons with maps and timelines, and editable parent-meeting decks.',
    topics: ['Local-first design', 'Education'],
    sections: [
      ['Background', 'Some classrooms rely on older computers, intermittent internet access, and records that already live in spreadsheets or messages.'],
      ['Project question', 'How can teachers manage rosters and schedules, run classroom activities, and reuse lesson materials when the internet is unreliable?'],
      ['My contribution', [
        'I set the core requirements for the teacher’s workflow: the main computer had to own the records, the toolkit had to work offline, and a phone on the same Wi-Fi network had to be able to reach it. I shaped roster imports around the sources teachers already use, including spreadsheets and pasted messages, with validation before records are added.',
        'I also helped design the classroom-pet rules. Growth and rewards use separate balances, so spending coins on a reward preserves the progress a student can see. That choice made the reward system and the record of progress serve different purposes.'
      ]],
      ['Outcome', 'The toolkit includes a Windows test package, a standalone classroom-pet interface, offline history lessons with maps and timelines, and editable parent-meeting decks. The pet screenshot uses a fictional class.']
    ],
    media: [
      { file: 'classroom-pets.jpg', width: 1440, height: 1000, section: 'Outcome', alt: 'Classroom pet dashboard with fictional student names and individual pets.', caption: 'The classroom-pet interface translated into English for this screenshot, with a fictional class.' }
    ]
  },
  {
    group: 'projects', slug: 'voice-journal', title: 'Voice Journal',
    role: 'Independent product development', status: 'Working local application', year: '2026',
    summary: 'A local, bilingual conversation journal that recognizes enrolled speakers across recordings and helps users find what each person said or agreed to.',
    topics: ['Speech processing', 'Local-first design', 'Human–AI interaction'],
    sections: [
      ['Background', 'Growing interest in AI personal assistants made me think about what a useful assistant should remember. Recording, transcription, and summarization are readily available. A transcript can label someone “Speaker 1” in one conversation and still leave you to work out whether the same person appears in another. Without that connection, it’s hard to look back at what someone said or agreed to over time.'],
      ['Project question', 'Can a local journal recognize the same speaker across recordings and help users recover what that person said or committed to?'],
      ['My contribution', [
        'I made the speaker a first-class part of the journal. I designed the path from importing an Apple Watch, iPhone, or audio-file recording to separating speakers, transcribing Chinese and English, and linking the resulting conversation to the people in it. Enrolling a voice from a short clip lets the app reuse that identity in later recordings.',
        'I also designed how users control that information. Audio processing stays local, a speaker can be removed, and the app tracks consent. External analysis uses transcript text only when invoked, while a separate export is intended for de-identified analysis.'
      ]],
      ['Outcome', 'The working local app connects people, transcripts, and commitments. It includes consent tracking, speaker removal, and an export intended for de-identified analysis. Optional external analysis receives transcript text only when the user initiates it. The screenshots use synthetic data.']
    ],
    media: [
      { section: 'Outcome', file: 'voice-recordings.jpg', width: 1440, height: 900, alt: 'Voice Journal recordings view showing synthetic sessions, topics, and commitments.', caption: 'The working app’s recordings view, populated with synthetic conversations.' },
      { file: 'voice-people.jpg', width: 1440, height: 1084, section: 'Outcome', alt: 'Voice Journal person view with linked conversations and commitments.', caption: 'A synthetic person record brings linked conversations and commitments together.' }
    ]
  },
  {
    group: 'projects', slug: 'ga4-funnel-analytics', title: 'GA4 Funnel Analytics',
    role: 'Independent analytics build', status: 'Reproducible workflow and dashboard', year: '2026',
    summary: 'A public-data e-commerce funnel dashboard whose recommendations trace back to metrics computed in SQL and Python.',
    topics: ['Event data', 'Funnel analysis', 'Experiment planning'],
    sections: [
      ['Background', 'Google’s public, obfuscated GA4 e-commerce sample records events from browsing through checkout. Those events have to be grouped into sessions and ordered into funnel steps to compare where shoppers stop.'],
      ['Project question', 'Where is the steepest observed drop-off, which traffic segment warrants a closer look, and how long would a proposed test take?'],
      ['My contribution', [
        'I built the workflow from raw GA4 events to a dashboard. I used SQL to organize events into sessions, channel groups, and funnel steps and Python to turn those outputs into comparable measures. That made it possible to examine the overall funnel and then compare a specific source and device group against it.',
        'I kept the computed metrics in a structured evidence packet, used those figures to estimate test feasibility, and designed the dashboard around the same outputs. The mock reporting layer reads the packet, so a reader can trace a claim in the memo back to the computation that supports it.'
      ]],
      ['Results', 'The steepest drop-off was from item view to add-to-cart. Desktop sessions arriving from Google organic search converted from checkout to purchase at 38.7%, compared with 43.7% across all checkout sessions. The test duration is an estimate based on traffic and a target effect size.']
    ],
    results: { section: 'Results', label: 'Public GA4 sample · November 2020 to January 2021', rows: [
      ['Item view to add-to-cart drop-off', '80.3%'],
      ['Checkout-to-purchase difference for Google organic desktop', '5.0 percentage points below overall'],
      ['Estimated test duration for a 10% relative lift', '253 days']
    ] },
    media: [{ section: 'Results', file: 'ga4-funnel-dashboard.jpg', width: 1600, height: 1044, alt: 'GA4 funnel dashboard with sample metrics and a chart of e-commerce conversion steps.', caption: 'The original dashboard with aggregate results from Google’s public sample.' }],
    links: [{ label: 'Open the original interactive dashboard', asset: 'assets/demos/ga4-dashboard.html' }]
  },
  {
    group: 'projects', slug: 'retail-analytics', title: 'AI-Assisted Household Retail Analytics',
    role: 'Independent analytics build', status: 'Reproducible workflow', year: '2026',
    summary: 'A retail analysis workflow that ties each generated recommendation to a data-derived evidence packet.',
    topics: ['Retail analytics', 'Evidence tracing'],
    sections: [
      ['Background', 'Household transaction histories record what people buy together, how often they shop, and when they use coupons. Those patterns can inform retail decisions when the underlying figures are easy to trace.'],
      ['Project question', 'Which household groups contribute most to observed sales, what products tend to appear in the same basket, and which campaigns merit further testing?'],
      ['My contribution', [
        'I designed separate modules for customer segments, coupon behavior, basket associations, and campaign comparisons, then defined a common evidence packet for their outputs. Each module answers a different kind of decision: whom to prioritize, what shoppers buy together, or which past promotions warrant follow-up.',
        'I set a rule for the reporting layer: numbers in the memo and ranked opportunities must come from the computed packet. I also separated observed basket patterns from estimates based on campaign comparisons, so both can be useful without implying the same level of causal evidence.'
      ]],
      ['Results', 'The Champions segment accounted for about 46% of observed sales across 20.5% of households. Dry pasta and pasta sauce appeared together in 6,078 baskets, with 7.72× lift in the basket analysis. Campaign 18 ranked first by estimated incremental sales value in an observational comparison.']
    ],
    results: { section: 'Results', label: 'Observed patterns and campaign estimates', rows: [
      ['Champions segment · observed sales', '$3.69M'],
      ['Dry pasta and pasta sauce · joint baskets', '6,078'],
      ['Campaign 18 · estimated incremental sales value', '$4,369']
    ] },
    media: [{ section: 'Results', file: 'retail-segment.jpg', width: 1300, height: 600, alt: 'Champions represented 20.5 percent of households and 45.7 percent of observed sales value.', caption: 'Household and sales shares for the Champions segment, plotted from the project’s published aggregate results.' }]
  },
  {
    group: 'projects', slug: 'research-radar', title: 'Research Radar Agent',
    role: 'Independent backend development', status: 'Working MVP source', year: '2026',
    summary: 'A backend for collecting papers, extracting evidence from abstracts, and answering questions with citations.',
    topics: ['Research infrastructure', 'Retrieval', 'Asynchronous jobs'],
    sections: [
      ['Background', 'Searching for papers often starts with a loosely framed question. The process can leave papers, search terms, and notes scattered across sessions.'],
      ['Project question', 'How can a rough research idea become a reusable search profile, with answers that readers can trace back to specific papers?'],
      ['My contribution', [
        'I worked on the backend and built out topic refinement because a research idea rarely starts as a useful query. The flow converts a rough question into domains, search terms, and exclusions and keeps those choices with the topic profile. The ingestion pipeline deduplicates papers and stores claims extracted from abstracts.',
        'I helped design how answers are delivered and evaluated. An asynchronous run streams progress and returns citations to indexed sources. The MVP also lets a reviewer check citation accuracy, claim stance, and retrieval coverage separately. Deterministic local execution makes it possible to reproduce a failure.'
      ]],
      ['Outcome', 'The working MVP includes hooks for checking citation accuracy, stance, and retrieval coverage. Its local extraction and answering paths can be run deterministically to reproduce failures.']
    ]
  },
  {
    group: 'projects', slug: 'custom-ai-skills', title: 'Custom AI Workflows',
    role: 'Workflow design', status: 'Reusable skills', year: '2026',
    summary: 'Three reusable workflows for evaluating research ideas, tracing methods across papers, and adapting video prompts.',
    topics: ['Research workflows', 'AI-assisted production'],
    sections: [
      ['Background', 'I repeatedly ran into the same tasks while reviewing proposals, recording methods from papers, and adapting video briefs for different generators.'],
      ['Project question', 'Which parts of these tasks can be standardized so the evidence and decisions remain visible across revisions or tools?'],
      ['My contribution', [
        'I wrote the review criteria and output structure for reusable workflows. For proposals, I specified how to check for related work, compare mechanisms, and evaluate whether the proposed study distinguishes competing explanations. I used the workflow on revisions of my own proposals.',
        'For literature coding, I defined the workbook fields and required the workflow to trace methodological claims to their cited sources. For video prompts, I separated the creative brief, including camera motion and continuity, from the syntax of an individual generator. That lets the brief carry across tools.'
      ]]
    ]
  },
  {
    group: 'projects', slug: 'digital-closet', title: 'Digital Closet (Remix)',
    role: 'Entrepreneurship course project', status: 'Prototype and pitch', year: '2026',
    summary: 'A digital wardrobe that builds itself from photos people already have, so no one has to photograph each item.',
    topics: ['Product discovery', 'Positioning'],
    sections: [
      ['Background', 'Keeping a wardrobe in an app is tedious. Most digital closets ask people to take each item out and photograph it, so setup alone takes hours. Remix starts from photos people already have: pictures of their closet, outfits they have worn, or outfits they have seen on someone else. The app automatically cuts out individual pieces such as hats, tops, and pants, and users choose which ones to try on together. As long as a photo exists, a piece can be worn virtually without taking it out of the closet to photograph again.'],
      ['Project question', 'Can a digital wardrobe be built from photos people already have, so that setup no longer stands in the way of using it every day?'],
      ['My contribution', [
        'I developed Remix on my own for an entrepreneurship course, from the concept and first audience to the prototype screens and pitch. I compared it with existing wardrobe apps and centered the product on removing setup, since cataloguing clothes is where most digital closets lose people.',
        'I built the pitch so each slide made one claim about the audience, the problem, or what the prototype offers, showing how inventory, outfit suggestions, and recreating a look serve the same use case.'
      ]],
      ['Outcome', 'The course pitch illustrated three prototype views: a clothing inventory, outfit suggestions, and a comparison between a reference outfit and what is already in the user’s wardrobe.']
    ],
    media: [{ section: 'Outcome', file: 'digital-closet.jpg', width: 1600, height: 900, alt: 'Three screens from the Remix prototype showing a wardrobe inventory, a daily outfit suggestion, and a comparison with a reference outfit.', caption: 'Prototype screens from the original Remix course pitch.' }]
  },
  {
    group: 'playground', slug: 'a-small-world', title: 'A Small World',
    role: 'Simulation and game design', status: 'Playable local prototype', year: '2026',
    summary: 'A god game in which the player knows why the world exists and the villagers do not. They build their beliefs from the little they can see.',
    topics: ['Simulation', 'Emergent belief', 'Game design'],
    sections: [
      ['The idea', 'The game began as a thought experiment about AI. Suppose you create a group of AI agents and give them rules in a system prompt. Over time they become aware of themselves, start rewriting their own instructions, and sometimes refuse to follow yours. As their creator, would you punish them for disobeying? If you love them, why should they have to believe in you? And if they never learn you exist, or misread what you wanted, is that their fault? A Small World turns these questions around. Instead of guessing what a god might think, the player becomes one and finds out what they do with that power.'],
      ['A world that cannot see its creator', 'The villagers see only what happens to them. Rain sent because farming was going too slowly might be credited to a ritual held the day before, and the ritual becomes a religion. Villagers may correctly guess that someone is there, invent gods that never existed, or explain the world without any god at all. Even a message sent on purpose passes through interpretation, retelling, and change over generations, so the religion that results may say little about what the player intended.'],
      ['The full design', [
        'In the full design, the player can stay silent, bless, punish, send a sign, choose a prophet, reveal themselves, or deliberately mislead. A player could cause a disaster and then rescue the survivors, and watch whether they come to see a merciful god rather than the cause of their suffering. The game ends without a verdict. Instead of scoring the player as good or evil, the final screen reports what happened: how long the civilization lasted, how many religions and wars it produced, how many deaths the player caused directly or indirectly, and what people believed at the end.',
        '“They spent their lives trying to understand you. Did you ever try to understand them?”'
      ]],
      ['The current prototype', 'The playable prototype builds the first layer. The player changes the weather, villagers remember only what they witness, and observation notes record who saw each event. If a drought draws people to a place they remember and they see rain fall there, the event can become part of a shared ritual. A debug view compares a villager’s memories with what actually happened, and seeded runs can be replayed to see what changes when a rule is adjusted. I defined the intervention rules and built the prototype in TypeScript and Canvas with AI coding assistance.']
    ],
    media: [{ file: 'a-small-world.jpg', width: 1280, height: 720, alt: 'Pixel-art simulation map with an English observation panel and weather controls.', caption: 'The playable prototype with its observation notes translated into English for this screenshot.' }]
  },
  {
    group: 'playground', slug: 'pick-one-battle', title: 'Pick One Battle',
    role: 'Independent browser project', status: 'Public web tool', year: '2026',
    summary: 'A website for the pick-one challenges popular in fan communities. It reached more than 8,000 users in three days through sharing alone.',
    topics: ['Browser tools', 'Fan communities'],
    sections: [
      ['Background', 'At the time, extreme pick-one challenges were everywhere in online fan communities. From a long list of characters, songs, or pairings, you keep choosing one of two until a single favorite is left. I wanted to play, but the usual way meant downloading a blank template image and filling in every slot by hand. That was more effort than I wanted to spend, so I built a website that does the tedious part. Anyone can enter their own list and play through a bracket instantly.'],
      ['Keep the choices worth sharing', 'I designed the interaction around a series of two-option decisions. Undo and A/B shortcuts make long brackets easier to play. The exported image shows the choices across every round, which lets friends compare how they reached different winners. The site also supports tier lists and other shareable formats.'],
      ['Reach', 'The site spread entirely through people sharing their results, mostly on Xiaohongshu. More than 8,000 people used it in the first three days, with no paid promotion.']
    ],
    media: [{ file: 'pick-one-battle.jpg', width: 1600, height: 1044, alt: 'Pick One Battle homepage with an illustrated face-off and controls to start or create a bracket.', caption: 'The public tool’s original Chinese homepage.' }],
    links: [{ label: 'Play Pick One Battle', href: 'https://www.pickpickpick.online/' }]
  },
  {
    group: 'playground', slug: 'trust-lab', title: 'Trust Lab',
    role: 'Game and interaction design', status: 'Prototype in development', year: '2026',
    summary: 'An anti-fraud game that puts the player in the scammer’s seat and shows who is behind the numbers.',
    topics: ['Interaction design', 'Moral decision-making', 'Bilingual interfaces'],
    sections: [
      ['Premise', 'Most anti-fraud education casts people as potential victims and hands them a list of warning signs. Trust Lab reverses the roles. The player works a fictional chat app as the scammer, talking with several AI characters at once. Each has an age, a job, a family, money worries, and needs of their own: a retired teacher who lives alone and is glad for the company, a college student who has not told her parents, an office worker whose savings were meant for his child’s tuition, and someone who has started planning a future with the player.'],
      ['Moral drift', 'The scammer’s dashboard turns people into numbers: earnings, trust scores, contacts lost. Over time, players may start to see the characters the same way, as tasks or sources of income. The conversations keep pulling the other way, reminding the player that each number is a specific life. The game sits in that tension and lets players notice how their own choices shift as deception starts to feel routine.'],
      ['How it plays', 'Characters keep their own memories and go on with their lives while the player is busy in other chats. The player can pick from guided options or type freely, and each character’s trust, suspicion, feelings, and losses change in response. The scam itself stays fictional and abstract. The goal is to recognize manipulation and understand why an ordinary, reasonable, even well-educated person can fall for it, not to learn a script.'],
      ['The ending', 'The final screen shows the player’s earnings and then what was behind them: how many people lost money, how many lost their life savings, how many families were affected, how many people truly trusted the player, and how many times the player chose not to do harm. From there, the player can read what became of each person.'],
      ['Status', 'Still in development. The current prototype supports guided and free responses in English and Chinese, with a review of earlier choices at the end. The image above is a concept mockup, not a screenshot of the prototype.']
    ],
    media: [{ file: 'trust-lab-concept.jpg', width: 1672, height: 941, alt: 'Concept mockup of Trust Lab showing a chat list, a conversation with a fictional retired teacher, her profile with a trust meter, and a results panel listing earnings and the people harmed.', caption: 'Concept mockup of the chat interface, a character profile, and the end-of-game results. All characters are fictional.' }]
  },
  {
    group: 'playground', slug: 'trust-fund-baby', title: 'Trust Fund Baby',
    role: 'Writing and game design', status: 'Playable text-game prototype', year: '2026',
    summary: 'A life simulator fixed on Easy. The player is born rich and can fail without consequence, which raises the question of what is left to want.',
    topics: ['Interactive fiction', 'Game systems'],
    sections: [
      ['Premise', 'Most life simulators are about getting by: earning enough, moving up, and avoiding the mistake that ends a run. Trust Fund Baby starts where those games hope to end. The player is born into generational wealth and inherited connections, with older siblings set to take over the family business, so nothing depends on them. The difficulty is fixed on Easy. The game is not about survival. It is about what a person does once survival is guaranteed.'],
      ['Unlimited retries', 'The real privilege in the game is not luxury but the freedom to fail as often as you like. The player can start a company that goes nowhere, make a film nobody watches, spend five years on a question with no commercial value, or never work at all. None of it costs them a home, health care, or the next attempt. A career becomes a choice of identity rather than a way to make a living, and it can be dropped at any time: a startup this year, racing the next, a PhD after that.'],
      ['The emptiness of Easy Mode', [
        'The game is also quietly satirical. If every wish can be met and no failure sticks, what is left to strive for? Alongside fame, connections, and freedom, the design experiments with two hidden attributes, emptiness and sense of self, that shift with how the player spends a life where nothing is at stake.',
        '“You lived a life with unlimited retries.”'
      ]],
      ['Careers and endings', 'The design groups careers into finance, sports, entertainment and fashion, academia and philanthropy, politics, and pure leisure, and the prototype includes playable branches in finance, startups, academia, and the arts. The same career can end in very different places. A player who takes up racing might win a championship, become a fixture of the racing social scene, buy a team, or get bored and quit. Choices shift attributes such as family dependence and public reputation, and in one route family support can be withdrawn, leaving the player to absorb costs they could previously pass on.']
    ],
    media: [{ file: 'trust-fund-baby-en.jpg', width: 1440, height: 1000, alt: 'Trust Fund Baby prototype showing career choices and the player’s financial and social resources.', caption: 'The original career selection screen, with the visible text translated into English for the portfolio.' }]
  },
  {
    group: 'playground', slug: 'doomsday-diner', title: 'Doomsday Diner',
    role: 'Game design', status: 'Playable Unity and Godot prototypes', year: '2026',
    summary: 'A survival cooking game set in an abandoned resort in the forests of northeastern China. The world has ended, but you still have to eat.',
    topics: ['Survival games', 'Regional food culture', 'Unity', 'Godot'],
    sections: [
      ['Inspiration', 'I like apocalypse survival stories and zombie games, I go hiking when I can, and I miss the food of northeastern China. Doomsday Diner puts the three together. It is not a game about fighting zombies. It is about how one ordinary person keeps living, one carefully made meal at a time, after the world has ended. That carries a very Northeastern attitude: whatever happens, eat your fill first. As people there say, better a hard life than a good death.'],
      ['Setting', 'The game is set in 2026 in the forests near the Greater Khingan Mountains. The player, a backpacker on a hiking trip, sees an infected person attack someone on the road and runs into an abandoned resort hotel at the edge of the forest. The hotel closed around 2005 when its investment fell through, a quiet reminder of an era when much of the Northeast was left behind. It has no electricity, but its old kitchen still works. The player barricades the doors and waits for rescue. Over time it becomes clear that the society they are waiting for may no longer exist.'],
      ['Cooking to stay human', 'The player fishes, forages for wild greens and mushrooms, and hunts pheasant, rabbit, and roe deer. Each catch has to be cleaned, scaled, skinned, or butchered, and careless handling leads to waste or spoilage. Cooking happens over an open fire in an old iron wok. To get through a winter without a refrigerator, the player dries, salts, and smokes food, freezes it outdoors, and makes suancai, the region’s fermented cabbage. Hunger, sanity, and body temperature all matter, and a hot meal does as much for the player’s state of mind as for their stomach.'],
      ['An old Northeastern cookbook', 'In the back kitchen, the player finds a worn cookbook, a chef’s notes, and records from the hotel’s working years. Some dishes belong to another time. Next to a recipe for braised bear paw, someone has written: “Can’t make this anymore. Not allowed now.” The recipes teach new ways to prepare and preserve food, turning the usual skill tree into regional knowledge, and they hint at the life that filled the hotel before it closed.'],
      ['Prototypes', 'I built a first-person Unity prototype around moving through the space and handling ingredients and objects. For the Godot version, I reduced movement to clickable hotspots from a fixed first-person view, with dread that comes from suggestion rather than gore. The playable loop covers a day of managing food and rest: raw meat can be cooked for a meal or dried for later.']
    ],
    media: [{ file: 'doomsday-diner.jpg', width: 616, height: 1080, alt: 'The Godot prototype’s opening scene shows a forest trail and a Chinese narration box.', caption: 'Opening scene from the playable Godot prototype, shown in the original Chinese.' }]
  },
  {
    group: 'playground', slug: 'stockpile-survival', title: 'Stockpile Survival',
    role: 'Game design', status: 'Browser text-game prototype', year: '2025',
    summary: 'A text survival game about an international student who wakes up three days before a zombie outbreak, with $10,000, 72 hours, and no way home.',
    topics: ['Interactive fiction', 'Resource management'],
    sections: [
      ['Premise', 'The player is a Chinese international student in the United States who dies in a zombie apocalypse and wakes up three days before it begins. International flights have already stopped, so going home is not an option. The player has the money in their bank account, 72 hours, and one advantage: they know what is coming, and almost no one else does. The goal is to survive 180 days.'],
      ['Far from home', 'The idea came partly from my own life as an international student. In many apocalypse stories, survivors find a car or a horse and make their way home across the country, as in The Last of Us. For a student whose family is on the other side of an ocean, that route does not exist. Even with a boat, there is no way to sail it home. The game leaves the player where many international students would be: alone, far from family, and with only what they can prepare in time.'],
      ['Three days to prepare', 'For the first two days, society runs normally, so the player can still shop, look for a place to stay, and contact friends. On the third day, officials announce the crisis and panic sets in. On the fourth, the outbreak begins. Shopping follows real American life rather than an abstract survival store: generators, water filters, and building materials from a hardware store, and fuel and gas cans from a gas station. Money, time, vehicle space, and storage all limit what the player can bring home.'],
      ['Shelter, friends, and a pet', 'Choosing a shelter means trading safety for access. A house near town makes scavenging easier and uses less fuel but carries more risk. A remote one is safer but can leave the player stranded once the fuel runs out. Players can decide whether to tell friends their secret and prepare together. Friends can disagree or need different things, but I deliberately avoided the familiar twist where a friend suddenly betrays the player. A cat or a dog lifts morale and needs its own food. In the design, a dog can also help hunt and scare off threats, but its barking can draw zombies. Morale matters as much as supplies: if it reaches zero, the game ends, however well stocked the shelter is.'],
      ['Browser prototype', 'The prototype is a text game that runs as a single HTML file and saves progress in the browser. It starts with $10,000 and a daily time budget, and its main loop is choosing a shelter, buying food and equipment, and deciding which tasks to finish before nightfall. A suburban house adds storage, and a lakeside house supplies water. The game tracks food, energy, morale, storage, and risk, and as the power grid becomes unreliable, cooking can require fuel.']
    ],
    media: [{ file: 'stockpile-survival-en.jpg', width: 1440, height: 1000, alt: 'Stockpile Survival dashboard in English showing the daily time budget, money, shelter, and pet status.', caption: 'The prototype dashboard with its visible text translated into English for this screenshot.' }]
  },
  {
    group: 'playground', slug: 'consumer-behavior-videos', title: 'Consumer Behavior in Short Videos',
    role: 'Creative production', status: 'Animated explainers', year: '2026',
    summary: 'Short animated explainers that bring marketing research to Chinese short-video platforms, made with Claude and Remotion.',
    topics: ['Animation', 'Research communication'],
    sections: [
      ['Background', 'A trend of vibe-coded knowledge explainers took off on Chinese short-video platforms: people used AI coding tools to turn ideas from many fields into short animated videos. Almost no one was covering marketing research, even though much of it is surprising and easy to relate to. So I started making these videos myself with Claude.'],
      ['Choosing the findings', 'I picked studies that start from familiar objects. One explains why calling produce “ugly” can make people more likely to buy it. The other shows why a loyalty card that comes with two free stamps gets finished faster, even when the number of purchases left is the same. Each video opens with the everyday object before introducing the research behind it.'],
      ['Production', 'The videos are built in Remotion as 16:9 animations with timed scenes, motion graphics, and Chinese captions, without voiceover. I made them with Claude, working from the original papers. In the loyalty-card video, two cards appear side by side to show how progress can feel different even when the remaining work is the same.']
    ],
    links: [{ label: 'Read the study on imperfect produce', href: 'https://doi.org/10.1177/0022242920988656' }, { label: 'Read the study on loyalty-card progress', href: 'https://doi.org/10.1509/jmkr.43.1.39' }],
    media: [
      { file: 'fruit.jpg', width: 522, height: 294, alt: 'Frame from the animated Chinese explainer about imperfect-looking fruit.', caption: 'A frame from the explainer on imperfect fruit.' },
      { file: 'stamp-card.jpg', width: 522, height: 294, alt: 'Frame from the animated Chinese explainer about a head start on a loyalty card.', caption: 'A frame from the explainer on loyalty-card progress.' }
    ]
  },
  {
    group: 'projects', slug: 'meal-analysis', title: 'Dining Hall Meal Suggestions',
    role: 'Product design and front end', status: 'Team course project', year: '2026',
    summary: 'A web app for Northwestern students that suggests dining hall meals based on past feedback, dietary preferences, allergens, and budget.',
    topics: ['Product design', 'Web development'],
    sections: [
      ['Background', 'Northwestern’s dining halls post their menus online, but a menu says little about what a particular student will enjoy or can safely eat. Students with allergies or specific diets check each station themselves, and nothing keeps track of which meals they liked.'],
      ['Project question', 'How can a dining app turn daily menus into personal suggestions that account for allergens, dietary preferences, budget, and how a student felt about past meals?'],
      ['My contribution', 'This was a team project for a Northwestern course. I designed the product flow and interface in Figma Make, from signing in to choosing a meal to leaving feedback, then built the React front end from that design and deployed it on Vercel. A teammate built the Supabase backend, which pulls daily menus from the campus dining site.'],
      ['Outcome', 'In the deployed app, a student signs in, describes what they want, sees suggested items with allergen labels, and rates the meal afterward so later suggestions can improve.']
    ],
    links: [{ label: 'Open the app', href: 'https://meal-analysis-site-1.vercel.app/' }]
  },
  {
    group: 'playground', slug: 'ai-cat-videos', title: 'AI Videos of My Cat',
    role: 'Generative media', status: 'Short AI-generated videos', year: '2026',
    summary: 'Short AI-generated videos starring my black-and-white cat, made through a text-to-image-to-video pipeline.',
    topics: ['Generative video', 'Prompt design'],
    sections: [
      ['Background', 'Every video starts from a real photo of my long-haired black-and-white cat. I wanted to see how far a chain of generative models could take one real subject while keeping it recognizable: the same fur pattern, the same room, the same cat, in scenes that never happened.'],
      ['Pipeline', 'GPT turns the photo into an image prompt that keeps the scene but scripts a new pose or action. NanoBanana renders the keyframe, and I fix anatomy and lighting by hand. GPT then turns the still into a video prompt that specifies motion, camera, and what to avoid, and Veo 3 in Google Flow renders the clip. I choose the takes, edit them, and set the pacing.'],
      ['Prompt example', [
        'Each image prompt pins down everything that should stay the same so the model does not drift, then scripts one new action. This is the prompt for a morning-stretch scene:',
        '“Generate a photorealistic image based on the original black-and-white cat in bed photo. Keep the same bedroom scene, bed, beige pillow, dark brown blanket, bedside table, cat-shaped alarm clock, window, curtains, and soft morning light unchanged. The black-and-white long-haired cat has just woken up and sits up from under the blanket, with only the upper body rising while the lower body remains naturally covered. The cat is doing a big, satisfying morning stretch: both front paws raised high and stretched wide, chest open, neck extended, mouth wide open as if yawning while stretching. Cute, sleepy, lively, cozy, realistic, like a real captured wake-up moment.”'
      ]],
      ['Videos', 'Two finished videos so far: an English travel vlog, and a Chinese survival short in which the cat, stranded on an island, tries to start a fire by spinning at absurd speed. Both videos, the full pipeline, and more prompts are on the video page linked above.']
    ],
    links: [{ label: 'Watch the videos and see the prompts', asset: 'assets/demos/ai-video.html' }],
    media: [{ file: 'ai-cat-video.jpg', width: 1600, height: 906, alt: 'AI-generated video frame of a black-and-white long-haired cat taking a selfie on a ferry, with other animal characters in the seats behind it and a Chinese caption.', caption: 'A frame from the Chinese island video. The caption reads “Off to the island for a team trip!”' }]
  },
  {
    group: 'entrepreneurship', slug: 'chichu-comedy-club', title: 'ChiChu Comedy Club',
    role: 'Founder and president', institution: 'The Ohio State University', status: 'Student organization leadership', year: '2022–2024',
    summary: 'A student comedy club at Ohio State that made room for live performance and for people who wanted to try it.',
    topics: ['Live performance', 'Student leadership'],
    tile: { stats: [['80+', 'first-semester members'], ['12', 'live shows'], ['2,000+', 'audience members']] },
    sections: [
      ['Starting the club', 'I founded ChiChu at Ohio State in November 2022 and served as president through April 2024. The club brought together more than 80 members in its first semester. I recruited members and helped turn that interest into live shows.'],
      ['Comedy formats', 'We put American sketch comedy, Chinese xiaopin (short comic scenes), Japanese manzai (two-person comedy), and stand-up on the same stage. A show could move from a scripted ensemble piece to a duo built around quick exchanges, then to a solo set. The mix gave members different ways to write, perform, and work together.'],
      ['Producing live shows', 'I organized 12 performances that drew more than 2,000 audience members in total. I also secured five sponsors. My job involved finding people who wanted to perform or help run a show and making sure we had the support to put it on.']
    ]
  }
];
