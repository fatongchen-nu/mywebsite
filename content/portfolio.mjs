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
    summary: 'Can the signals we send to a recommender change what we like before it sends anything back?',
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
    summary: 'Can asking a platform’s AI to summarize a published post change who sees it in recommendations?',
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
    summary: 'How do people express political views in different social settings?',
    sections: [
      ['Background and research question', 'People express political views in settings with different audiences and norms. The project asks how those settings relate to which views people share and how they express them.'],
      ['My contribution', 'My work spans study design, analysis, and writing: reviewing the literature to define what to measure, building topic models and text-based measures of political and moral language, analyzing how expression differs across contexts, and drafting the methods for the paper.'],
      ['Status', 'Ongoing. Findings are not yet public.']
    ]
  },
  {
    group: 'research', slug: 'content-versus-delivery', title: 'Content and Delivery in Feedback',
    role: 'Research Assistant', status: 'Research Assistantship', institution: 'Columbia Business School',
    summary: 'What do people attend to when they expect to give feedback?',
    sections: [
      ['Background and research question', 'Feedback can concern what was communicated or how it was delivered. The project asks whether anticipating a request for feedback shifts attention toward either aspect.'],
      ['My contribution', 'My work covered developing and validating an LLM-based method for coding open-ended feedback, testing how robust the study’s conclusions are, applying the method across studies, and drafting the Methods section and Web Appendix.'],
      ['Status', 'Ongoing. Findings are not yet public.']
    ]
  },
  {
    group: 'research', slug: 'ai-digital-twins', title: 'AI Digital Twins and Individual Differences',
    role: 'Research Assistant', status: 'Research Assistantship', institution: 'Columbia Business School',
    summary: 'Can a simulated response capture what is distinctive about the particular person it represents?',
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
    summary: 'How can generated captions explain a science demonstration accurately enough to support learning?',
    topics: ['Factual evaluation', 'Prompt design', 'Educational AI'],
    sections: [
      ['Background and research question', 'Captions for K–12 science demonstrations need to describe what students can actually see. Even a fluent caption can introduce an object or event that does not appear in the footage. The project asked how to identify these errors and prompt for descriptions grounded in the video.'],
      ['Approach and contribution', 'I compared generated captions with the source footage, flagged unsupported details, and developed targeted prompts to address the inconsistencies I found.']
    ]
  },
  {
    group: 'projects', slug: 'household-shopping-decline', title: 'Predicting Household Purchase Declines',
    role: 'Independent Senior Capstone', status: 'Academic Capstone', institution: 'Northwestern University',
    summary: 'An AutoResearch-style project in which AI agents ran 871 forecasting experiments on grocery transactions, with human auditing before a sealed holdout test.',
    topics: ['AI research agents', 'Transaction data', 'Predictive evaluation'],
    sections: [
      ['Background', 'AutoResearch-style workflows let AI agents propose, run, and log experiments in a loop. That makes hundreds of model variations cheap to try, and also makes it easy to keep whatever happens to score well on one split. The capstone applies this workflow to a retail question: predicting when a household’s shopping is about to drop.'],
      ['Project question', 'Can changes in basket contents and shopping intervals forecast a decline of at least 50% over the next four weeks, measured as average weekly transaction line items in weeks with recorded purchases? And how should a person supervise an agent-driven search so that its gains hold up?'],
      ['My contribution', [
        'I set up the AutoResearch loop: I defined the prediction target and evaluation rules up front, gave the agents a recency, frequency, and monetary value baseline to beat, and had them generate and run 871 experiments on 2.5 million grocery transactions.',
        'My main role was supervising the search. I read the experiment logs, overrode a greedy selection rule that would have dropped a useful group of features, rechecked promising changes against comparable runs, and used repeated cross-validation to catch gains that came from a single lucky split. I committed to the final specification before opening the sealed household holdout.'
      ]],
      ['Results', 'The ratio of recent to historical basket value produced the strongest early gain. In a matched comparison, development AUC rose from 0.643 to 0.708. The final model reached 0.768 in repeated development cross-validation and 0.808 on the sealed household holdout.']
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
    summary: 'An Android app that turns a phone camera into spoken obstacle alerts for blind and low-vision users.',
    topics: ['Computer vision', 'Real-time detection', 'Human-centered design'],
    sections: [
      ['Background', 'Computer vision now steers cars and drones through city streets, yet people who are blind or have low vision, who walk the same streets, have gained far less from it. I first saw what this technology could do on an autonomous driving research project at Ohio State, and I started VisualGuide in October 2025 to point it at that gap. A useful assistive camera has to surface the right cue in time, and an alert on every frame makes it harder to tell which one matters.'],
      ['Project question', 'How can an Android app turn a live camera feed into timely spoken cues about nearby obstacles?'],
      ['My contribution', [
        'I founded and led a small team and spoke with blind content creators about what makes a cue useful while moving. I translated those conversations into engineering priorities: minimize delay, surface nearby obstacles, and avoid a stream of repetitive alerts.',
        'The team built the Android detection and alert pipeline. Within that work, I helped prioritize how quickly a detection should become a cue and how often the app should repeat it.'
      ]],
      ['Outcome', 'We built a working Android app that runs on a phone, uses its camera to detect obstacles, and reads out spoken alerts. The screenshot shows the app waiting at a crosswalk during testing.']
    ],
    media: [
      { section: 'Outcome', file: 'visualguide-crosswalk-test-en.jpg', width: 1939, height: 1720, alt: 'VisualGuide crosswalk test screen in Chinese, with numbered English labels for the language switch, the status message “Wait for the pedestrian signal,” the camera preview, the Stop button, and the prompt “Point the camera forward.”', caption: 'Crosswalk test, shown in the original Chinese interface with English labels.' }
    ],
    process: { section: 'My contribution', label: 'On-device detection and alert flow', steps: ['Camera input', 'Object detection and tracking', 'Risk scoring', 'Spoken alert'] }
  },
  {
    group: 'projects', slug: 'helo', title: 'Helo',
    role: 'Marketplace Design', status: 'Marketplace MVP',
    summary: 'A local services marketplace that matches customers with providers automatically, the way Uber matches riders with drivers, instead of asking either side to search.',
    topics: ['Reputation systems', 'Bayesian ratings', 'Marketplace matching'],
    sections: [
      ['Background', 'Hiring someone for a local job usually means scrolling through listings, comparing profiles, and messaging several providers before anyone is booked. Providers face the other side of the same problem: to get work, they have to market themselves and compete for attention one listing at a time. Helo works more like Uber. A customer describes the task, and the platform matches it to a suitable provider automatically. That puts a lot of weight on the matching rules, especially for new providers, who have little review history and would otherwise be judged on a handful of ratings.'],
      ['Project question', 'How can a marketplace match customers with providers automatically while giving new providers a fair chance to be matched?'],
      ['My contribution', [
        'I led the product and reputation design around an early marketplace problem: how to make ratings useful when many providers are new. I specified Bayesian adjustment to stabilize sparse ratings and time weighting so recent experiences count more. I also considered how to surface review patterns that merit scrutiny.',
        'I worked on the quality and administrative review flows alongside matching. The central trade-off was how much confidence the marketplace should require before a provider’s rating materially affects their visibility, especially when the provider is still building a track record.'
      ]],
      ['Outcome', 'The MVP included task posting, service categories, matching, and administrative review. The archived landing page shows how customers submitted a request.']
    ],
    media: [{ section: 'Outcome', file: 'helo-mvp-august.jpg', width: 1600, height: 894, alt: 'Helo landing screen with task posting and a sample local service request.', caption: 'Archived screenshot of the Helo marketplace MVP.' }]
  },
  {
    group: 'entrepreneurship', slug: 'stealth-ai-startup', title: 'Stealth AI Startup',
    role: 'Co-Founder', status: 'Healthcare AI · In stealth',
    summary: 'A healthcare AI startup I co-founded in 2026, currently in stealth.',
    sections: [
      ['The company', 'The company is in stealth. It builds AI for healthcare, with a focus on eldercare.'],
      ['My role', 'As a co-founder, I lead business strategy, fundraising, and commercialization. Much of the work is translation: explaining what the technology can do in terms that investors, hospitals, and care providers can evaluate, and shaping how the product is positioned for each of them.']
    ]
  }
];
