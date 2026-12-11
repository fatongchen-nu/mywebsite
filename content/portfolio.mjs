export const profile = {
  name: 'Fatong (Moria) Chen',
  nameZh: '陈法同',
  email: 'fatongchen2026@u.northwestern.edu',
  linkedin: '',
  interests: ['Self-presentation', 'Preference formation', 'Consumer judgment', 'Human–AI interaction'],
  methods: ['Behavioral experiments', 'Computational social science', 'Natural language processing', 'Machine learning and LLM evaluation']
};

export const entries = [
  {
    group: 'research', slug: 'algorithms-as-an-audience', title: 'Algorithms as an Audience for Self-Presentation',
    role: 'Independent Research Proposal', status: 'Proposal only · No study conducted',
    summary: 'You tap Like on a workout video you barely enjoyed because you want more fitness videos in your feed. Could that click change your taste before your feed changes?',
    topics: ['Self-perception', 'Preference formation', 'Recommendation systems'],
    sections: [
      ['Background', 'Someone who wants to see more educational videos might like a clip they barely enjoy to teach the feed what to show next. The click expresses a goal that differs from their current taste. The proposal asks what happens to that taste before the feed has a chance to respond.'],
      ['Research question', 'When people send a signal that conflicts with their current preferences, do they later like or choose more of that content? One possibility is that they take their behavior as a cue about what they like. They might instead explain the click as a tactic, or come to enjoy the content less if engaging with it feels like a means to an end.'],
      ['Proposed approach', 'An experiment in which participants react to clips from a category they want more of but currently like only moderately. Some are told their reactions will train their own feed, and the main outcome is whether their later liking and choices change.'],
      ['Testing the audience explanation', 'Follow-up studies compare a strategic signal with a matched neutral action, and an algorithm with a human curator, to test whether people treat the algorithm as an audience for their choices.'],
      ['Status', 'Proposal only. The studies have not been run.']
    ]
  },
  {
    group: 'research', slug: 'calling-the-platforms-ai', title: 'Calling the Platform’s AI',
    role: 'Independent Research Proposal', status: 'Proposal only · No study conducted',
    summary: 'A creator asks the platform’s AI for a summary in the comments. Could that request change who sees the post next?',
    topics: ['Creator strategy', 'Recommendation systems', 'Content visibility'],
    sections: [
      ['Background', 'A title or tag may omit details that would help a recommender match a post to the right audience. On platforms with an AI assistant in the comments, a creator may be able to ask it to summarize their own post. A reply shows that the assistant can respond. Whether it processes anything new or shares information with the recommender remains unknown.'],
      ['Research question', 'Does asking a platform-native assistant to summarize a post change its recommendation exposure? If the strategy has an effect, does it come from additional analysis of the post, from what viewers see in the comments, or from other signals that accompany the reply?'],
      ['Proposed approach', 'A field experiment that assigns consenting creators’ posts to one of four groups: no comment, an ordinary comment, a creator-written summary, or a request for the assistant’s summary. The main outcome is how many impressions each post receives from recommendations.'],
      ['Testing the mechanism', 'With platform cooperation, a follow-up could vary whether the assistant’s output reaches the recommender separately from whether viewers see the reply.'],
      ['Status', 'Proposal only. No pilot has been run.']
    ]
  },
  {
    group: 'research', slug: 'political-and-moral-expression', title: 'Political Expression',
    role: 'Research Assistant', status: 'Research Assistantship', institution: 'Kellogg School of Management',
    summary: 'When the audience changes, do people express the same political views differently, or do they bring up different views altogether?',
    sections: [
      ['Background and research question', 'People express political views in settings with different audiences and norms. The project asks how those settings relate to which views people share and how they express them.'],
      ['My contribution', 'My work spans study design, analysis, and writing: reviewing the literature to define what to measure, building topic models and text-based measures of political and moral language, analyzing how expression differs across contexts, and drafting the methods for the paper.'],
      ['Status', 'Ongoing. Findings are not yet public.']
    ]
  },
  {
    group: 'research', slug: 'content-versus-delivery', title: 'Content and Delivery in Feedback',
    role: 'Research Assistant', status: 'Research Assistantship', institution: 'Columbia Business School',
    summary: 'If you know you’ll have to give feedback afterward, do you listen differently? This project looks at what people notice about a message and its delivery.',
    sections: [
      ['Background and research question', 'Feedback can concern what was communicated or how it was delivered. The project asks whether anticipating a request for feedback shifts attention toward either aspect.'],
      ['My contribution', 'My work covered developing and validating an LLM-based method for coding open-ended feedback, testing how robust the study’s conclusions are, applying the method across studies, and drafting the Methods section and Web Appendix.'],
      ['Status', 'Ongoing. Findings are not yet public.']
    ]
  },
  {
    group: 'research', slug: 'ai-digital-twins', title: 'AI Digital Twins and Individual Differences',
    role: 'Research Assistant', status: 'Research Assistantship', institution: 'Columbia Business School',
    summary: 'An AI can write a plausible reply on someone’s behalf. Can you still tell whose reply it was meant to be?',
    topics: ['Persona simulation', 'Language analysis'],
    sections: [
      ['Background and research question', 'An AI-generated answer can sound plausible while revealing little about the particular person it represents. The project asks whether simulated responses preserve meaningful individual differences in how people express themselves.'],
      ['My contribution', 'My work included designing surveys and persona prompts, building the pipeline that generates simulated responses, and comparing simulated and actual responses using semantic and linguistic measures.'],
      ['Status', 'Ongoing. Findings are not yet public.']
    ]
  },
  {
    group: 'research', slug: 'educational-captions', title: 'AI-Generated Educational Content and Hallucination Mitigation',
    role: 'Research Intern', status: 'Internship Project', institution: 'National Engineering Laboratory for Cyberlearning and Intelligent Technology',
    summary: 'An AI-written caption can sound convincing and describe something that never happened in the video. I checked where that happened in classroom science demos.',
    topics: ['Factual evaluation', 'Prompt design', 'Educational AI'],
    sections: [
      ['Background and research question', 'Captions for K–12 science demonstrations need to describe what students can actually see. Even a fluent caption can introduce an object or event that does not appear in the footage. The project asked how to identify these errors and prompt for descriptions grounded in the video.'],
      ['Approach and contribution', 'I compared generated captions with the source footage, flagged unsupported details, and developed targeted prompts to address the inconsistencies I found.']
    ]
  },
  {
    group: 'projects', slug: 'household-shopping-decline', title: 'Predicting Household Purchase Declines',
    role: 'Independent Senior Capstone', status: 'Academic Capstone', institution: 'Northwestern University',
    summary: 'AI agents ran 871 experiments to predict when households would cut back on grocery shopping. I had to decide which gains to trust before opening the test set.',
    topics: ['AI research agents', 'Transaction data', 'Predictive evaluation'],
    sections: [
      ['Background', 'In an AutoResearch-style workflow, AI agents propose experiments, run them, and log the results in a loop. This makes it cheap to try hundreds of models. It also makes it easy to keep a result that only looks good by chance. I used this workflow on a retail question. I wanted to predict when a household is about to cut back on shopping.'],
      ['Project question', 'Can changes in what a household buys and how often it shops predict a drop of at least 50% over the next four weeks? I measured the drop in average weekly transaction line items, counting only weeks with purchases. A second question was how a person should supervise the agents so their gains hold up.'],
      ['My contribution', [
        'I set up the loop. I defined the prediction target and the evaluation rules before any experiments ran. I gave the agents a baseline built on recency, frequency, and spending to beat. They then generated and ran 871 experiments on 2.5 million grocery transactions.',
        'Most of my work was supervising the search. I read the experiment logs and overrode a greedy selection rule that would have dropped a useful group of features. I rechecked promising changes against similar runs. I also used repeated cross-validation to catch gains that came from one lucky split. I locked the final model before opening the held-out households.'
      ]],
      ['Results', 'The biggest early gain came from comparing a household’s recent basket value with its past basket value. In a matched comparison, this raised development AUC from 0.643 to 0.708. The final model reached 0.768 in repeated cross-validation and 0.808 on the held-out households.']
    ],
    results: { section: 'Results', label: 'Predictive performance', rows: [
      ['Recency, frequency, and monetary value baseline · development cross-validation', '0.610 AUC'],
      ['Final model · mean across repeated development cross-validation', '0.768 AUC'],
      ['Final model · sealed household holdout', '0.808 AUC']
    ] },
    media: [{ section: 'Results', file: 'capstone-experiments.jpg', width: 1600, height: 593, alt: 'Development AUC across logged experiments, grouped by the kind of model change.', caption: 'The original development log plot, grouped by experiment type. The sealed holdout was evaluated separately.' }]
  },
  {
    group: 'projects', slug: 'visualguide', title: 'VisualGuide',
    role: 'Founder', status: 'Assistive AI App',
    summary: 'A phone camera can spot an obstacle. The harder question is when to say something aloud, especially when the same obstacle stays in view.',
    topics: ['Computer vision', 'Real-time detection', 'Human-centered design'],
    sections: [
      ['Background', 'Computer vision already helps cars and drones get around city streets. People who are blind or have low vision walk the same streets, but they have gained much less from it. I first worked with this technology on an autonomous driving research project at Ohio State. In October 2025, I started VisualGuide to bring it to blind and low-vision users. To be useful, the app has to give the right alert at the right time. If it alerts on every frame, people can’t tell which warning matters.'],
      ['Project question', 'How can an Android app turn a live camera feed into spoken warnings about nearby obstacles, fast enough to be useful?'],
      ['My contribution', [
        'I founded and led a small team. I talked with blind content creators about what makes an alert useful while walking. From those talks, we set three priorities. Alerts had to come quickly, focus on nearby obstacles, and not repeat too often.',
        'The team built the Android detection and alert system. I helped decide how fast a detection should turn into a spoken alert and how often the app should repeat it.'
      ]],
      ['Outcome', 'We built a working Android app. It runs on a phone, detects obstacles with the camera, and reads alerts aloud. The screenshot is from a test at a crosswalk.']
    ],
    media: [
      { section: 'Outcome', file: 'visualguide-crosswalk-test-en.jpg', width: 1939, height: 1720, alt: 'VisualGuide crosswalk test screen in Chinese, with numbered English labels for the language switch, the status message “Wait for the pedestrian signal,” the camera preview, the Stop button, and the prompt “Point the camera forward.”', caption: 'Crosswalk test, shown in the original Chinese interface with English labels.' }
    ],
    process: { section: 'My contribution', label: 'On-device detection and alert flow', steps: ['Camera input', 'Object detection and tracking', 'Risk scoring', 'Spoken alert'] }
  },
  {
    group: 'projects', slug: 'helo', title: 'Helo',
    role: 'Marketplace Design', status: 'Marketplace MVP',
    summary: 'A customer describes a job and Helo picks a match. How do you make that work fairly when some providers have only a handful of reviews?',
    topics: ['Reputation systems', 'Bayesian ratings', 'Marketplace matching'],
    sections: [
      ['Background', 'Hiring someone for a local job usually means scrolling through listings, comparing profiles, and messaging several people. Providers have the opposite problem. To get work, they have to market themselves and compete for attention. Helo works more like Uber. A customer describes the task, and the platform matches it to a provider. So the matching rules matter a lot. They matter most for new providers, who have only a few reviews.'],
      ['Project question', 'How can a marketplace match customers with providers automatically and still give new providers a fair chance?'],
      ['My contribution', [
        'I led the product and rating design. The main problem was making ratings useful when many providers are new. I used a Bayesian adjustment so a few reviews don’t swing a rating too far. I also weighted recent reviews more heavily and looked at how to flag suspicious review patterns.',
        'I also worked on the quality and admin review flows. The hardest question was how many reviews a new provider should need before their rating really changes how often they get matched.'
      ]],
      ['Outcome', 'The MVP had task posting, service categories, matching, and admin review. The screenshot shows how a customer posts a request.']
    ],
    media: [{ section: 'Outcome', file: 'helo-mvp-august.jpg', width: 1600, height: 894, alt: 'Helo landing screen with task posting and a sample local service request.', caption: 'Archived screenshot of the Helo marketplace MVP.' }]
  },
  {
    group: 'entrepreneurship', slug: 'stealth-ai-startup', title: 'Stealth AI Startup',
    role: 'Co-Founder', status: 'Healthcare AI · In stealth',
    summary: 'I co-founded a healthcare AI startup focused on eldercare. My work includes figuring out how the product could fit into day-to-day care.',
    sections: [
      ['The company', 'The company is in stealth. It builds AI for healthcare, with a focus on eldercare.'],
      ['My role', 'As a co-founder, I lead business strategy, fundraising, and commercialization. Much of the work is translation: explaining what the technology can do in terms that investors, hospitals, and care providers can evaluate, and shaping how the product is positioned for each of them.']
    ]
  }
];
