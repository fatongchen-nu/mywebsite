export const selectedWork = [
  {
    group: 'projects', slug: 'classroom-tools', title: 'Classroom Toolkit',
    role: 'Education and product design', status: 'Working local tools and templates', year: '2026',
    summary: 'I built tools for a classroom that might lose its internet connection. One of them lets students spend reward coins without losing the progress they’ve made with a class pet.',
    topics: ['Local-first design', 'Education'],
    sections: [
      ['Background', 'Some classrooms run on old computers and unreliable internet. Student records often live in spreadsheets or chat messages.'],
      ['Project question', 'How can teachers manage rosters and schedules, run class activities, and reuse lesson materials without depending on the internet?'],
      ['My contribution', [
        'I set the core requirements. The teacher’s main computer holds the records, everything works offline, and a phone on the same Wi-Fi can connect to it. Teachers can import rosters from spreadsheets or pasted messages, and the data is checked before it’s added.',
        'I also helped design the classroom pet rules. Growth and rewards use separate balances. A student can spend coins on a reward without losing the progress their pet shows.'
      ]],
      ['Outcome', 'The toolkit includes a Windows test package, a classroom pet app, offline history lessons with maps and timelines, and editable parent-meeting slides. The pet screenshot uses a made-up class.']
    ],
    media: [
      { file: 'classroom-pets.jpg', width: 1440, height: 1000, section: 'Outcome', alt: 'Classroom pet dashboard with fictional student names and individual pets.', caption: 'The classroom-pet interface translated into English for this screenshot, with a fictional class.' }
    ]
  },
  {
    group: 'projects', slug: 'voice-journal', title: 'Voice Journal',
    role: 'Independent product development', status: 'Working local application', year: '2026',
    summary: 'Who agreed to follow up in last week’s meeting? I built a local journal that recognizes speakers across recordings, so you can look up what someone said.',
    topics: ['Speech processing', 'Local-first design', 'Human–AI interaction'],
    sections: [
      ['Background', 'I got interested in what an AI personal assistant should remember. Recording, transcribing, and summarizing are easy now. But a transcript might call someone “Speaker 1” in one recording and give no way to tell if they show up in another. Without that link, it’s hard to look back at what someone said or agreed to.'],
      ['Project question', 'Can a local journal recognize the same speaker across recordings and help users find what that person said or promised?'],
      ['My contribution', [
        'I organized the journal around people. I designed the flow from importing a recording from an Apple Watch, iPhone, or audio file, to separating speakers, transcribing Chinese and English, and linking the conversation to the people in it. Once a voice is enrolled from a short clip, the app can recognize it in later recordings.',
        'I also designed how users control this information. Audio is processed on the device. Users can remove a speaker, and the app records consent. Transcript text is sent out for analysis only when the user asks. A separate export is meant for de-identified research.'
      ]],
      ['Outcome', 'The app links people, transcripts, and commitments. It has consent tracking, speaker removal, and a de-identified export. The screenshots use made-up conversations.']
    ],
    media: [
      { section: 'Outcome', file: 'voice-recordings.jpg', width: 1440, height: 900, alt: 'Voice Journal recordings view showing synthetic sessions, topics, and commitments.', caption: 'The working app’s recordings view, populated with synthetic conversations.' },
      { file: 'voice-people.jpg', width: 1440, height: 1084, section: 'Outcome', alt: 'Voice Journal person view with linked conversations and commitments.', caption: 'A synthetic person record brings linked conversations and commitments together.' }
    ]
  },
  {
    group: 'projects', slug: 'ga4-funnel-analytics', title: 'GA4 Funnel Analytics',
    role: 'Independent analytics build', status: 'Reproducible workflow and dashboard', year: '2026',
    summary: 'In Google’s sample shopping data, the biggest drop happened between viewing an item and adding it to the cart. I built a dashboard to see where else shoppers stopped.',
    topics: ['Event data', 'Funnel analysis', 'Experiment planning'],
    sections: [
      ['Background', 'Google’s public GA4 sample records shopper events from browsing to checkout. To see where shoppers drop off, those events have to be grouped into sessions and put in funnel order.'],
      ['Project question', 'Where do the most shoppers drop off, which traffic segment needs a closer look, and how long would a test take?'],
      ['My contribution', [
        'I built the workflow from raw events to the dashboard. SQL groups events into sessions, channels, and funnel steps. Python turns those into comparable measures. I looked at the whole funnel first, then compared one traffic source and device against it.',
        'I saved the computed numbers in one evidence file and used them to estimate how long a test would take. The dashboard and the written memo both read from that file, so every claim in the memo can be traced back to a calculation.'
      ]],
      ['Results', 'The biggest drop was from viewing an item to adding it to the cart. Desktop sessions from Google organic search went from checkout to purchase 38.7% of the time. The rate for all checkout sessions was 43.7%. The test length is an estimate based on traffic and a target effect size.']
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
    summary: 'About one in five households accounted for nearly half the observed sales. I used the same grocery data to look at what people bought together and which promotions deserved a closer look.',
    topics: ['Retail analytics', 'Evidence tracing'],
    sections: [
      ['Background', 'Household shopping records show what people buy together, how often they shop, and when they use coupons. These patterns can guide retail decisions if the numbers are easy to check.'],
      ['Project question', 'Which households bring in the most sales, which products end up in the same basket, and which campaigns are worth testing again?'],
      ['My contribution', [
        'I designed separate modules for customer segments, coupon use, products bought together, and campaign results. All of them write to one shared evidence file. Each module helps with a different decision, such as which customers to focus on or which promotions to revisit.',
        'I set one rule for the written report. Every number in it has to come from the evidence file. I also kept basket patterns separate from campaign estimates, because the campaign numbers come from an observational comparison and are weaker evidence.'
      ]],
      ['Results', 'The Champions segment made up 20.5% of households and about 46% of observed sales. Dry pasta and pasta sauce showed up together in 6,078 baskets, with a lift of 7.72. Campaign 18 ranked first by estimated extra sales in an observational comparison.']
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
    summary: 'I wanted to start with a half-formed research question and see which papers could help answer it. Research Radar keeps the search terms and lets you follow the citations back to the source.',
    topics: ['Research infrastructure', 'Retrieval', 'Asynchronous jobs'],
    sections: [
      ['Background', 'A literature search often starts with a vague question. Papers, search terms, and notes end up scattered across sessions.'],
      ['Project question', 'How can a rough research idea become a reusable search profile, with answers that point back to specific papers?'],
      ['My contribution', [
        'I worked on the backend. I built topic refinement because research ideas rarely start as good search queries. It turns a rough question into fields, search terms, and exclusions and saves them with the topic. The ingestion step removes duplicate papers and stores claims taken from abstracts.',
        'I also helped design how answers are given and checked. A run streams its progress and returns citations to indexed papers. Reviewers can check citation accuracy, stance, and search coverage separately.'
      ]],
      ['Outcome', 'The working MVP includes checks for citation accuracy, stance, and search coverage. Its extraction and answering steps can run locally in a repeatable way, so failures can be reproduced.']
    ]
  },
  {
    group: 'projects', slug: 'custom-ai-skills', title: 'Custom AI Workflows',
    role: 'Workflow design', status: 'Reusable skills', year: '2026',
    summary: 'I turned three chores I kept doing by hand into reusable AI workflows: checking a proposal, tracing a method to its source, and adapting a video brief for another tool.',
    topics: ['Research workflows', 'AI-assisted production'],
    sections: [
      ['Background', 'I kept doing the same tasks over and over. I reviewed proposals, recorded methods from papers, and rewrote video briefs for different AI video tools.'],
      ['Project question', 'Which parts of these tasks can be made standard, so the evidence and decisions stay visible across drafts and tools?'],
      ['My contribution', [
        'I wrote the review criteria and output format for each workflow. For proposals, the workflow checks related work, compares mechanisms, and asks whether the study can tell competing explanations apart. I used it on drafts of my own proposals.',
        'For coding the literature, I defined the spreadsheet fields and made the workflow trace each method claim back to its source. For video prompts, I kept the creative brief, like camera movement and continuity, separate from each tool’s syntax. The same brief can then be used with different tools.'
      ]]
    ]
  },
  {
    group: 'projects', slug: 'digital-closet', title: 'Digital Closet (Remix)',
    role: 'Entrepreneurship course project', status: 'Prototype and pitch', year: '2026',
    summary: 'What could you wear with the jacket in an old outfit photo? Remix lets you pull clothes out of photos you already have and try them together.',
    topics: ['Product discovery', 'Positioning'],
    sections: [
      ['Background', 'Keeping a wardrobe in an app is tedious. Most digital closet apps make you take out each item and photograph it, and setup alone can take hours. Remix starts from photos you already have. These can be photos of your closet, outfits you’ve worn, or outfits you’ve seen on someone else. The app cuts out pieces like hats, tops, and pants, and you pick which ones to try on together. If you have a photo of something, you can wear it virtually without pulling it out of the closet.'],
      ['Project question', 'Can a digital wardrobe be built from existing photos, so setup no longer stops people from using it?'],
      ['My contribution', [
        'I made Remix on my own for an entrepreneurship course. I came up with the concept, chose the first users, designed the prototype screens, and built the pitch. I compared it with other wardrobe apps and focused on making setup easy, since that is where most people give up.',
        'In the pitch, each slide makes one point about the users, the problem, or the prototype. Together they show how the inventory, outfit suggestions, and recreating a look fit the same use.'
      ]],
      ['Outcome', 'The pitch showed three prototype screens. One is the clothing inventory, one suggests outfits, and one compares a reference outfit with clothes you already own.']
    ],
    media: [{ section: 'Outcome', file: 'digital-closet.jpg', width: 1600, height: 900, alt: 'Three screens from the Remix prototype showing a wardrobe inventory, a daily outfit suggestion, and a comparison with a reference outfit.', caption: 'Prototype screens from the original Remix course pitch.' }]
  },
  {
    group: 'playground', slug: 'a-small-world', title: 'A Small World',
    role: 'Simulation and game design', status: 'Playable local prototype', year: '2026',
    summary: 'You send rain to a village because the crops are dry. The villagers credit yesterday’s ritual. Given time, they may build a religion around it.',
    topics: ['Simulation', 'Emergent belief', 'Game design'],
    sections: [
      ['The idea', 'The game started as a thought experiment about AI. Suppose you create a group of AI agents and give them rules in a system prompt. Over time they become self-aware. They start rewriting their own instructions and sometimes refuse to follow yours. As their creator, would you punish them for disobeying? If you love them, why should they have to believe in you? If they never learn you exist, or misunderstand what you wanted, is that their fault? A Small World flips these questions around. The player gets to be the god and see what they do with that power.'],
      ['A world that cannot see its creator', 'The villagers only see what happens to them. You might send rain because farming is going too slowly. They might credit a ritual they held the day before, and that ritual becomes a religion. Some villagers may guess that someone is out there. Others may invent gods that don’t exist, or explain the world with no god at all. Even a message you send on purpose gets interpreted, retold, and changed over generations. The religion that comes out of it may have little to do with what you meant.'],
      ['The full design', [
        'In the full design, the player can stay silent, bless, punish, send a sign, choose a prophet, reveal themselves, or mislead people on purpose. A player could cause a disaster, rescue the survivors, and see if they come to worship a merciful god. The game doesn’t judge the player at the end. The final screen just shows what happened. It lists how long the civilization lasted, how many religions and wars it had, how many deaths the player caused directly or indirectly, and what people believed at the end.',
        '“They spent their lives trying to understand you. Did you ever try to understand them?”'
      ]],
      ['The current prototype', 'The playable prototype covers the first layer. The player changes the weather. Villagers remember only what they see, and observation notes record who saw each event. If a drought sends people to a place they remember and they see rain there, it can turn into a shared ritual. A debug view compares a villager’s memories with what really happened. Runs can be replayed with the same random seed to see what changes when a rule changes. I set the intervention rules and built the prototype in TypeScript and Canvas with help from AI coding tools.']
    ],
    media: [{ file: 'a-small-world.jpg', width: 1280, height: 720, alt: 'Pixel-art simulation map with an English observation panel and weather controls.', caption: 'The playable prototype with its observation notes translated into English for this screenshot.' }]
  },
  {
    group: 'playground', slug: 'pick-one-battle', title: 'Pick One Battle',
    role: 'Independent browser project', status: 'Public web tool', year: '2026',
    summary: 'Put your favorite songs or characters in a bracket and pick one at a time until only one is left. More than 8,000 people tried it in the first three days.',
    topics: ['Browser tools', 'Fan communities'],
    sections: [
      ['Background', 'At the time, extreme pick-one challenges were everywhere in online fan communities. You start with a long list of characters, songs, or ships and keep picking one of two until one favorite is left. I wanted to play, but you had to download a blank template image and fill in every slot by hand. I didn’t want to do that, so I built a website that does it for you. You enter your own list and start playing right away.'],
      ['Design', 'The game is a series of two-option choices. Undo and A/B keyboard shortcuts make long brackets easier. The exported image shows your choices in every round, so friends can compare how they got to different winners. The site also has tier lists and other formats people can share.'],
      ['Reach', 'The site spread only through people sharing their results, mostly on Xiaohongshu. More than 8,000 people used it in the first three days. I didn’t pay for any promotion.']
    ],
    media: [{ file: 'pick-one-battle.jpg', width: 1600, height: 1044, alt: 'Pick One Battle homepage with an illustrated face-off and controls to start or create a bracket.', caption: 'The public tool’s original Chinese homepage.' }],
    links: [{ label: 'Play Pick One Battle', href: 'https://www.pickpickpick.online/' }]
  },
  {
    group: 'playground', slug: 'trust-lab', title: 'Trust Lab',
    role: 'Game and interaction design', status: 'Prototype in development', year: '2026',
    summary: 'The dashboard shows a trust score. The chat shows a person. In this fictional anti-fraud game, you play the scammer and see what your choices cost the people you talk to.',
    topics: ['Interaction design', 'Moral decision-making', 'Bilingual interfaces'],
    sections: [
      ['Premise', 'Most anti-fraud education treats people as possible victims and gives them a list of warning signs. Trust Lab flips the roles. You play the scammer in a made-up chat app and talk with several AI characters at once. Each one has an age, a job, a family, money problems, and needs of their own. One is a retired teacher who lives alone and is glad to have someone to talk to. One is a college student who hasn’t told her parents. One is an office worker whose savings were for his child’s tuition. Another has started planning a future with you.'],
      ['Moral drift', 'The scammer’s dashboard turns people into numbers, like earnings, trust scores, and lost contacts. Over time, players may start to see the characters that way too, as tasks or income. The chats keep reminding them that each number is a real life. Players may notice their own choices changing as lying starts to feel normal.'],
      ['How it plays', 'Characters have their own memories, and their lives go on while you’re busy in other chats. You can pick from options or type freely. Each character’s trust, suspicion, feelings, and losses change based on what you do. The scam itself stays made-up and abstract. The point is to recognize manipulation and to understand why ordinary, smart people fall for it. The game does not teach a script.'],
      ['The ending', 'At the end, the game shows how much you earned. Then it shows the cost. It counts how many people lost money, how many lost all their savings, how many families were hurt, how many people truly trusted you, and how many times you chose not to cause harm. You can then read what happened to each person.'],
      ['Status', 'Trust Lab is still in development. The current prototype has guided and free responses in English and Chinese, and players can review their earlier choices at the end. The image above is a concept mockup and not a screenshot of the prototype.']
    ],
    media: [{ file: 'trust-lab-concept.jpg', width: 1672, height: 941, alt: 'Concept mockup of Trust Lab showing a chat list, a conversation with a fictional retired teacher, her profile with a trust meter, and a results panel listing earnings and the people harmed.', caption: 'Concept mockup of the chat interface, a character profile, and the end-of-game results. All characters are fictional.' }]
  },
  {
    group: 'playground', slug: 'trust-fund-baby', title: 'Trust Fund Baby',
    role: 'Writing and game design', status: 'Playable text-game prototype', year: '2026',
    summary: 'Start a company that goes nowhere, spend years on a question no one will fund, or change careers again. This life simulator gives you enough family money to try all three.',
    topics: ['Interactive fiction', 'Game systems'],
    sections: [
      ['Premise', 'Most life simulators are about getting by. You earn money, move up, and avoid the mistake that ends your run. Trust Fund Baby starts where those games hope to end. You’re born into old money and inherited connections, and your older siblings will take over the family business. Nothing depends on you. The difficulty is locked on Easy. The game is not about survival. It is about what a person does once survival is guaranteed.'],
      ['Unlimited retries', 'The real privilege here is being able to fail as many times as you want. You can start a company that goes nowhere, make a film no one watches, spend five years on a question with no commercial value, or never work at all. You never lose your home, your health care, or your next chance. A career becomes something you try on, and you can drop it any time. You might start a company this year, race cars next year, and do a PhD after that.'],
      ['The emptiness of Easy Mode', [
        'There’s some satire in it too. If every wish comes true and no failure sticks, what is left to work toward? Along with fame, connections, and freedom, the design tests two hidden stats, emptiness and sense of self. They change based on how you spend a life where nothing is at stake.',
        '“You lived a life with unlimited retries.”'
      ]],
      ['Careers and endings', 'The design groups careers into finance, sports, entertainment and fashion, academia and philanthropy, politics, and pure leisure. The prototype has playable paths in finance, startups, academia, and the arts. The same career can end in very different ways. If you take up racing, you might win a championship, become a regular on the racing social scene, buy a team, or get bored and quit. Your choices change stats like family dependence and public reputation. On one path your family cuts you off, and you have to deal with costs you used to pass on.']
    ],
    media: [{ file: 'trust-fund-baby-en.jpg', width: 1440, height: 1000, alt: 'Trust Fund Baby prototype showing career choices and the player’s financial and social resources.', caption: 'The original career selection screen, with the visible text translated into English for the portfolio.' }]
  },
  {
    group: 'playground', slug: 'doomsday-diner', title: 'Doomsday Diner',
    role: 'Game design', status: 'Playable Unity and Godot prototypes', year: '2026',
    summary: 'You find an old kitchen in an abandoned resort in northeast China. With no refrigerator, part of surviving winter is deciding what to cook tonight and what to preserve.',
    topics: ['Survival games', 'Regional food culture', 'Unity', 'Godot'],
    sections: [
      ['Inspiration', 'I like apocalypse survival stories and zombie games. I go hiking when I can, and I miss the food of northeast China. Doomsday Diner puts these together. There are zombies, but you don’t spend the game fighting them. You spend it keeping one ordinary person alive, one carefully made meal at a time. That reflects a very northeastern attitude. Whatever happens, eat your fill first. As people there say, better a hard life than a good death.'],
      ['Setting', 'The game takes place in 2026 in the forests near the Greater Khingan Mountains. You play a backpacker on a hiking trip. You see an infected person attack someone on the road and run into an abandoned resort hotel at the edge of the forest. The hotel closed around 2005 after its investment fell through, like many places in the Northeast in those years. It has no electricity, but the old kitchen still works. You block the doors and wait for rescue. Over time you realize the world you’re waiting for may be gone.'],
      ['Cooking to stay human', 'You fish, gather wild greens and mushrooms, and hunt pheasant, rabbit, and roe deer. Everything has to be cleaned, scaled, skinned, or butchered, and careless handling wastes food or makes it spoil. You cook over an open fire in an old iron wok. There is no refrigerator, so to get through winter you dry, salt, and smoke food, freeze it outside, and make suancai, the region’s pickled cabbage. You have to watch hunger, sanity, and body temperature. A hot meal helps your mood as much as your hunger.'],
      ['An old Northeastern cookbook', 'In the back kitchen you find an old cookbook, a chef’s notes, and records from when the hotel was open. Some dishes are from another time. Next to a recipe for braised bear paw, someone wrote “Can’t make this anymore. Not allowed now.” The recipes teach you new ways to prepare and store food. They work like a skill tree built from regional food knowledge. They also hint at the people who used to fill the hotel.'],
      ['Prototypes', 'I built a first-person Unity prototype where you walk around and handle ingredients and objects. For the Godot version, I switched to clickable hotspots and a fixed first-person view. The scary parts come from hints and atmosphere, and the game avoids showing gore. The playable loop covers one day of managing food and rest. You can cook raw meat for a meal or dry it for later.']
    ],
    media: [{ file: 'doomsday-diner.jpg', width: 616, height: 1080, alt: 'The Godot prototype’s opening scene shows a forest trail and a Chinese narration box.', caption: 'Opening scene from the playable Godot prototype, shown in the original Chinese.' }]
  },
  {
    group: 'playground', slug: 'stockpile-survival', title: 'Stockpile Survival',
    role: 'Game design', status: 'Browser text-game prototype', year: '2025',
    summary: 'Flights home have stopped. You’re an international student with $10,000 and three days before a zombie outbreak. What goes in the trunk first?',
    topics: ['Interactive fiction', 'Resource management'],
    sections: [
      ['Premise', 'You’re a Chinese international student in the United States. You die in a zombie apocalypse and wake up three days before it starts. International flights have already stopped, so you can’t go home. You have the money in your bank account, 72 hours, and one advantage. You know what’s coming, and almost no one else does. The goal is to survive 180 days.'],
      ['Far from home', 'The idea came partly from my own life as an international student. In a lot of apocalypse stories, survivors find a car or a horse and make their way home, like in The Last of Us. If your family is across an ocean, that isn’t possible. Even if you found a boat, you couldn’t sail it home. In the game, you end up where many international students would really be. You’re on your own and far from family, with only what you could get ready in three days.'],
      ['Three days to prepare', 'For the first two days, everything runs normally. You can still shop, look for a place to stay, and call friends. On day three, the government announces the crisis and people panic. On day four, the outbreak begins. Shopping works like real life in the US. You buy generators, water filters, and building supplies at a hardware store, and fuel and gas cans at a gas station. Money, time, car space, and storage all limit what you can bring home.'],
      ['Shelter, friends, and a pet', 'A house near town makes scavenging easier and uses less fuel, but it’s more dangerous. A remote house is safer, but you can get stuck there when the fuel runs out. You can decide whether to tell friends your secret and prepare together. Friends may disagree with you or need different things, but I left out the usual twist where a friend suddenly betrays you. A cat or a dog keeps your spirits up and needs its own food. In the design, a dog can also help hunt and scare off threats, but its barking can attract zombies. If morale hits zero, the game ends, no matter how much food you’ve stored.'],
      ['Browser prototype', 'The prototype is a text game in a single HTML file, and it saves progress in the browser. You start with $10,000 and a daily time limit. Each day you choose a shelter, buy food and supplies, and decide what to finish before dark. A suburban house gives you more storage, and a lakeside house gives you water. The game tracks food, energy, morale, storage, and risk. Once the power grid fails, cooking can use up fuel.']
    ],
    media: [{ file: 'stockpile-survival-en.jpg', width: 1440, height: 1000, alt: 'Stockpile Survival dashboard in English showing the daily time budget, money, shelter, and pet status.', caption: 'The prototype dashboard with its visible text translated into English for this screenshot.' }]
  },
  {
    group: 'playground', slug: 'consumer-behavior-videos', title: 'Consumer Behavior in Short Videos',
    role: 'Creative production', status: 'Animated explainers', year: '2026',
    summary: 'Why might an “ugly” label help sell fruit? And why can two free stamps make a loyalty card feel easier to finish? I animated the research behind both.',
    topics: ['Animation', 'Research communication'],
    sections: [
      ['Background', 'Vibe-coded knowledge videos became popular on Chinese short-video platforms. People used AI coding tools to explain ideas from all kinds of fields. Almost no one was covering marketing research, even though a lot of it is surprising and easy to relate to. So I started making these videos with Claude.'],
      ['Choosing the findings', 'I picked studies that start with everyday objects. One explains why calling produce “ugly” can make people more likely to buy it. The other shows why a loyalty card that starts with two free stamps gets finished faster, even when the number of purchases left is the same. Each video starts with the object and then gets to the research.'],
      ['Production', 'The videos are 16:9 animations made in Remotion, with timed scenes, motion graphics, and Chinese captions and no voiceover. I made them with Claude, working from the original papers. In the loyalty card video, two cards appear side by side to show how the same amount of progress can feel different.']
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
    summary: 'The dining hall menu tells you what’s being served. This course project asks what you’d actually want to eat, given your tastes, allergies, and budget.',
    topics: ['Product design', 'Web development'],
    sections: [
      ['Background', 'Northwestern’s dining halls post their menus online. But a menu doesn’t tell a student what they’ll like or what’s safe for them to eat. Students with allergies or special diets have to check each station themselves, and nothing remembers which meals they liked.'],
      ['Project question', 'How can an app turn daily menus into personal suggestions based on allergies, diet, budget, and past feedback?'],
      ['My contribution', 'This was a team project for a Northwestern course. I designed the product flow and interface in Figma Make, from signing in to picking a meal to leaving feedback. I then built the React front end and deployed it on Vercel. A teammate built the Supabase backend. It pulls daily menus from the campus dining site.'],
      ['Outcome', 'In the app, a student signs in, says what they want, gets suggestions with allergy labels, and rates the meal afterward. The ratings help improve later suggestions.']
    ],
    links: [{ label: 'Open the app', href: 'https://meal-analysis-site-1.vercel.app/' }]
  },
  {
    group: 'playground', slug: 'ai-cat-videos', title: 'AI Videos of My Cat',
    role: 'Generative media', status: 'Short AI-generated videos', year: '2026',
    summary: 'My cat has never made a travel vlog or been stranded on an island. Both videos started with real photos.',
    topics: ['Generative video', 'Prompt design'],
    sections: [
      ['Background', 'Every video starts with a real photo of my long-haired black-and-white cat. I wanted to see if a chain of AI models could put my cat in scenes that never happened and still keep it looking like my cat.'],
      ['Pipeline', 'First, GPT writes an image prompt that keeps the scene from the photo and adds a new pose or action. NanoBanana makes the keyframe, and I fix the anatomy and lighting by hand. Then GPT writes a video prompt that sets the motion, the camera, and what to avoid. Veo 3 in Google Flow makes the clip. Last, I pick the best takes, edit them, and set the pacing.'],
      ['Prompt example', [
        'Each image prompt lists everything that should stay the same, so the model doesn’t drift, and then adds one new action. Here is the prompt for a morning stretch scene.',
        '“Generate a photorealistic image based on the original black-and-white cat in bed photo. Keep the same bedroom scene, bed, beige pillow, dark brown blanket, bedside table, cat-shaped alarm clock, window, curtains, and soft morning light unchanged. The black-and-white long-haired cat has just woken up and sits up from under the blanket, with only the upper body rising while the lower body remains naturally covered. The cat is doing a big, satisfying morning stretch: both front paws raised high and stretched wide, chest open, neck extended, mouth wide open as if yawning while stretching. Cute, sleepy, lively, cozy, realistic, like a real captured wake-up moment.”'
      ]],
      ['Videos', 'I’ve finished two videos. One is an English travel vlog. The other is a Chinese survival short where the cat, stranded on an island, tries to start a fire by spinning really fast. You can watch both and read more prompts on the video page linked above.']
    ],
    links: [{ label: 'Watch the videos and see the prompts', asset: 'assets/demos/ai-video.html' }],
    media: [{ file: 'ai-cat-video.jpg', width: 1600, height: 906, alt: 'AI-generated video frame of a black-and-white long-haired cat taking a selfie on a ferry, with other animal characters in the seats behind it and a Chinese caption.', caption: 'A frame from the Chinese island video. The caption reads “Off to the island for a team trip!”' }]
  },
  {
    group: 'entrepreneurship', slug: 'chichu-comedy-club', title: 'ChiChu Comedy Club',
    role: 'Founder and president', institution: 'The Ohio State University', status: 'Student organization leadership', year: '2022–2024',
    summary: 'At Ohio State, I started a comedy club where one show could move from American sketch to Chinese xiaopin, Japanese manzai, and stand-up.',
    topics: ['Live performance', 'Student leadership'],
    tile: { stats: [['80+', 'first-semester members'], ['12', 'live shows'], ['2,000+', 'audience members']] },
    sections: [
      ['Starting the club', 'I founded ChiChu at Ohio State in November 2022 and served as president through April 2024. The club brought together more than 80 members in its first semester. I recruited members and helped turn that interest into live shows.'],
      ['Comedy formats', 'We put American sketch comedy, Chinese xiaopin (short comic scenes), Japanese manzai (two-person comedy), and stand-up on the same stage. A show could move from a scripted ensemble piece to a duo built around quick exchanges, then to a solo set. The mix gave members different ways to write, perform, and work together.'],
      ['Producing live shows', 'I organized 12 performances that drew more than 2,000 audience members in total. I also secured five sponsors. My job involved finding people who wanted to perform or help run a show and making sure we had the support to put it on.']
    ]
  }
];
