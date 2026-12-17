export const SITE = {
  name: 'Apex Bee',
  legalName: 'APEX BEE',
  url: 'https://www.apex-bee.com.ng',
  tagline: 'Business strategy, technology and creative media — one accountable team.',
  description: 'Apex Bee is a Nigerian digital agency combining business strategy and branding, technology and AI, and creative media production for growing companies.',
  email: 'apexbee08@gmail.com',
  whatsapp: [
    { number: '2348106821963', label: '+234 810 682 1963' },
    { number: '2349019104417', label: '+234 901 910 4417' }
  ],
  socials: [
    { name: 'X', handle: '@apex_bee_', url: 'https://x.com/apex_bee_' },
    { name: 'Instagram', handle: '@apex.bee', url: 'https://instagram.com/apex.bee' },
    { name: 'Telegram', handle: '@apexXbee', url: 'https://t.me/apexXbee' }
  ],
  legalDate: '24 October 2026',
  formEndpoint: '' // Set to a form-backend URL to receive submissions directly; until then forms hand off honestly via WhatsApp/email.
};

export const PRACTICES = [
  { key: 'strategy', num: '01', title: 'Strategy & Brand', short: 'Positioning and identity that make a business clear, credible and easy to choose.' },
  { key: 'technology', num: '02', title: 'Technology & AI', short: 'Product design, websites, software, AI automation and messaging commerce — built for how African customers actually buy.' },
  { key: 'media', num: '03', title: 'Content & Media', short: 'Film, motion and social content produced as one system, not disconnected one-off assets.' }
];

export const SERVICES = [
  {
    slug: 'brand-strategy-identity', title: 'Brand Strategy & Identity', practice: 'strategy',
    short: 'Positioning, logo, visual systems and guidelines that give your brand one clear, consistent identity.',
    intro: 'A brand is more than a logo. We define what your business stands for, who it serves and why it should be chosen — then build the visual system that makes everything you publish feel like it comes from the same place.',
    who: ['Founders launching a new business or product', 'Established businesses whose identity no longer matches their ambition', 'Companies expanding into new markets or locations'],
    problems: ['Inconsistent look across packaging, web and social', 'A logo that does not reflect the quality of the business', 'No clear positioning, so marketing feels random', 'Teams producing off-brand material because nothing is documented'],
    capabilities: ['Brand positioning', 'Brand identity', 'Logo design', 'Visual systems', 'Typography and colour systems', 'Brand guidelines', 'Graphic design'],
    deliverables: ['Positioning statement and audience definition', 'Logo suite (primary, secondary, mark)', 'Colour palette and typography system', 'Brand guidelines document', 'Stationery and collateral templates', 'Social profile and cover assets', 'Messaging and tone-of-voice direction'],
    process: [['Discovery', 'We learn what your brand stands for, who it serves and where it competes.'], ['Strategy', 'Positioning, audience and messaging are agreed before any design begins.'], ['Identity system', 'Logo, colour, type and supporting elements are designed to work together.'], ['Guidelines and handover', 'Everything is documented so your team can apply the brand correctly.']],
    timeline: 'Typically confirmed at scoping based on scope.',
    pricing: 'Quote confirmed in writing after scoping.',
    faqs: [['How many logo concepts do you present?', 'Typically 2–3 focused directions, each with a clear rationale.'], ['Will I own the final logo?', 'Yes — full ownership and usage terms are agreed in writing before work begins.'], ['Can you refresh an existing brand instead of starting over?', 'Yes. A refresh keeps the equity you have built while fixing consistency and quality.']]
  },
  {
    slug: 'business-growth-consulting', title: 'Business & Growth Consulting', practice: 'strategy',
    short: 'Digital business strategy, positioning and growth planning for owners who need a clear next move.',
    intro: 'Before design or technology, the business decision has to be right. We help owners clarify positioning, prioritise growth moves and plan digital transformation in practical steps — not theory.',
    who: ['Owners planning a launch, relaunch or expansion', 'Businesses investing in digital for the first time', 'Teams that need an outside view before committing budget'],
    problems: ['Spending on marketing or a website without a clear offer', 'Too many priorities and no sequence', 'Digital tools adopted randomly, none connected', 'Growth stalled and the cause is unclear'],
    capabilities: ['Business consultation', 'Digital business strategy', 'Business positioning', 'Growth planning', 'Digital transformation guidance'],
    deliverables: ['Current-state review of offer, audience and channels', 'Positioning and priority recommendations', 'Sequenced growth / digital roadmap', 'Budget guidance for the recommended next steps'],
    process: [['Listen', 'We map your business, market and constraints.'], ['Diagnose', 'We identify the highest-leverage problems and opportunities.'], ['Plan', 'You receive a prioritised, sequenced plan with costs and timelines.'], ['Support', 'We can implement with you or hand over to your team.']],
    timeline: 'Scoped per engagement; a focused consultation can be booked as a first step.',
    pricing: 'Quote confirmed in writing after scoping.',
    faqs: [['Is this only for large companies?', 'No. Most of our consulting is for small and growing businesses making their first serious digital investment.'], ['Do I have to buy other services afterwards?', 'No. The plan is yours either way.']]
  },
  {
    slug: 'ui-ux-product-design', title: 'UI/UX & Product Design', practice: 'technology',
    short: 'Research-led interface design, wireframes, prototypes and design systems for digital products.',
    intro: 'Good product design removes friction between a user and the outcome they came for. We research, wireframe, prototype and systematise interfaces so development is faster and users succeed.',
    who: ['Startups building a first product', 'Businesses redesigning a website, app or dashboard', 'Teams that need a design system before scaling development'],
    problems: ['Users abandon flows they cannot understand', 'Inconsistent screens slowing down developers', 'Design decisions made by opinion, not evidence', 'A product that looks fine but does not convert'],
    capabilities: ['User research', 'Interface design', 'User experience', 'Wireframes', 'Prototyping', 'Design systems', 'Product experiences'],
    deliverables: ['Research summary and user flows', 'Wireframes for key journeys', 'High-fidelity interface designs', 'Clickable prototype', 'Design system / component library', 'Developer handover notes'],
    process: [['Research', 'Users, tasks and constraints are understood first.'], ['Structure', 'Flows and wireframes fix the logic before the look.'], ['Design', 'Interfaces are designed as a system, not single screens.'], ['Prototype and handover', 'Flows are tested as prototypes and handed over cleanly.']],
    timeline: 'Confirmed at scoping based on product size; included where relevant in larger engagements.',
    pricing: 'Quote confirmed in writing after scoping.',
    faqs: [['Do you design for mobile and desktop?', 'Yes — responsive behaviour is designed, not left to chance.'], ['Can you work with our existing developers?', 'Yes. Handover includes specs, assets and component documentation.']]
  },
  {
    slug: 'web-ecommerce-development', title: 'Web & E-commerce Development', practice: 'technology',
    short: 'Fast, credible business websites and online stores designed to convert visitors into enquiries and sales.',
    intro: 'Your website is where credibility is checked. We design and build business websites, corporate sites, landing pages and e-commerce platforms that load fast, read clearly and make the next step obvious.',
    who: ['Businesses whose website undersells them', 'Retailers moving sales online', 'Companies launching campaigns that need landing pages'],
    problems: ['A slow, dated site that damages trust', 'Visitors who cannot find prices, services or contact options', 'An online store that is hard to buy from on a phone', 'No structure for search engines to index'],
    capabilities: ['Business websites', 'Corporate websites', 'Landing pages', 'E-commerce platforms', 'Custom website experiences', 'Website optimisation'],
    deliverables: ['Information architecture and page plan', 'Responsive design across phone, tablet and desktop', 'Built website or store with CMS where needed', 'SEO foundations: clean URLs, metadata, sitemap', 'Analytics and contact/WhatsApp integration', 'Launch checks and handover'],
    process: [['Plan', 'Pages, content and conversion paths are mapped first.'], ['Design', 'Layouts are designed around your brand and buyers.'], ['Build', 'Clean, fast, accessible code with real content.'], ['Launch and support', 'Checks, training and post-launch support.']],
    timeline: 'Focused engagements. larger engagements: 5–8 weeks. Confirmed at scoping.',
    pricing: 'Quote confirmed in writing after scoping.',
    faqs: [['Will my site work well on phones?', 'Yes. Mobile layouts are designed intentionally, not compressed from desktop.'], ['Can customers order through WhatsApp?', 'Yes — see Messaging & Social Commerce Integration.'], ['Do you write the content?', 'We structure and refine content with you; final claims always come from your business.']]
  },
  {
    slug: 'software-product-engineering', title: 'Software & Product Engineering', practice: 'technology',
    short: 'Custom web applications, dashboards, business systems and API integrations built around your operations.',
    intro: 'When off-the-shelf tools stop fitting, we build the system that does: internal dashboards, business management tools, customer platforms and the integrations that connect them.',
    who: ['Businesses running operations on spreadsheets and chat threads', 'Founders building a digital product', 'Teams that need internal tools or customer portals'],
    problems: ['Manual processes that break as volume grows', 'Data scattered across disconnected tools', 'No visibility into operations or performance', 'Software bought off the shelf that forces workarounds'],
    capabilities: ['Custom web applications', 'Business management systems', 'Dashboards', 'Digital platforms', 'Custom software solutions', 'API integrations'],
    deliverables: ['Requirements and system architecture', 'Designed interfaces for every user role', 'Built application with authentication and permissions', 'API and third-party integrations', 'Testing, deployment and documentation', 'Support and iteration plan'],
    process: [['Scope', 'Workflows, roles and data are mapped before code.'], ['Prototype', 'Key flows are validated early.'], ['Build', 'Iterative development with regular reviews.'], ['Deploy and support', 'Launch, training and ongoing improvement.']],
    timeline: 'Scoped per system after discovery; milestones are agreed in writing before build.',
    pricing: 'Quote confirmed in writing after scoping.',
    faqs: [['Can you integrate with tools we already use?', 'Usually, where those tools provide an API. We confirm during scoping.'], ['Who owns the code?', 'Ownership terms are agreed in writing before work begins.']]
  },
  {
    slug: 'ai-automation-integration', title: 'AI Automation & Integration', practice: 'technology',
    short: 'AI assistants, chatbots and workflow automation that remove repetitive manual work from your business.',
    intro: 'AI is useful where it removes real work: answering repeat questions, qualifying enquiries, drafting routine documents, moving data between tools. We identify those points and build automation your team can trust.',
    who: ['Businesses drowning in repeat enquiries', 'Teams copying data between systems by hand', 'Owners who want AI value without AI theatre'],
    problems: ['Staff time spent on questions with known answers', 'Slow first response losing customers', 'Manual data entry and follow-up', 'AI tools bought but never integrated into workflow'],
    capabilities: ['AI assistants', 'Chatbots', 'Business workflow automation', 'AI integrations', 'Repetitive task automation', 'Intelligent business processes'],
    deliverables: ['Automation opportunity review', 'Assistant/chatbot configured on your business knowledge', 'Workflow automations connected to your tools', 'Human handover paths where judgement matters', 'Testing against real enquiry scenarios', 'Team guidance on use and limits'],
    process: [['Audit', 'We find repetitive work worth automating — and what to leave human.'], ['Design', 'Flows, tone and escalation rules are agreed.'], ['Build and test', 'Tested against real questions before launch.'], ['Improve', 'Reviewed and refined from actual usage.']],
    timeline: 'Scoped per workflow; a starter automation review is the usual first step.',
    pricing: 'Quote confirmed in writing after scoping.',
    faqs: [['Will a chatbot replace my staff?', 'No. It handles repeat questions and routes everything else to your team with context.'], ['What if the AI does not know an answer?', 'It says so and hands over to a human. We design for honesty, not bluffing.']]
  },
  {
    slug: 'messaging-social-commerce', title: 'Messaging & Social Commerce Integration', practice: 'technology',
    short: 'WhatsApp and social integration that turns chat into a sales and support channel — built for African buyers.',
    intro: 'In Nigeria and across Africa, business happens on WhatsApp. We connect your website, store and operations to WhatsApp and social messaging so customers can enquire, order and get support where they already are.',
    who: ['Retailers and service businesses selling through chat', 'Businesses whose customers prefer WhatsApp to email or forms', 'Teams losing enquiries across personal phones'],
    problems: ['Orders scattered across staff members’ personal chats', 'No catalogue, payment or follow-up structure in chat', 'Slow replies outside working hours', 'Website visitors who leave instead of messaging'],
    capabilities: ['WhatsApp integration', 'Messaging automation', 'Social platform integrations', 'Customer communication workflows', 'Social commerce experiences'],
    deliverables: ['WhatsApp entry points across site and social', 'Catalogue and ordering flow design', 'Automated greetings, FAQs and qualification', 'Human handover and team workflow', 'Order/enquiry tracking structure', 'Staff guidance and templates'],
    process: [['Map', 'We map how customers currently enquire and buy.'], ['Design', 'Flows, messages and handover rules are designed.'], ['Connect', 'Website, store and messaging are integrated.'], ['Train', 'Your team gets templates and a clear workflow.']],
    timeline: 'Scoped per integration; often combined with web or e-commerce work.',
    pricing: 'Quote confirmed in writing after scoping.',
    faqs: [['Do customers need an app or account?', 'No. They use the WhatsApp they already have.'], ['Can this connect to our online store?', 'Yes — chat ordering and store ordering can run as one system.']]
  },
  {
    slug: 'content-media-production', title: 'Content & Media Production', practice: 'media',
    short: 'Brand films, videography, motion design and social content produced as one coherent system.',
    intro: 'Content fails when every asset is made in isolation. We plan and produce video, motion and campaign visuals as a system — one creative direction across film, social and design.',
    who: ['Brands that need consistent, professional content', 'Businesses launching products, events or campaigns', 'Teams with footage but no editing or direction capacity'],
    problems: ['Inconsistent content quality damaging the brand', 'Good footage sitting unused', 'Social channels silent between campaigns', 'Freelancers producing work with no shared direction'],
    capabilities: ['Video editing', 'Professional videography', 'Brand films', 'Event coverage', 'Motion graphics', 'Logo animation', 'Creative direction', 'Digital content creation', 'Social media content', 'Graphic design and campaign visuals'],
    deliverables: ['Content plan tied to business goals', 'Shot and edited video in platform-ready formats', 'Motion graphics and logo animation', 'Campaign and social visual sets', 'Captions, covers and posting assets', 'Organised asset library for reuse'],
    process: [['Direct', 'Creative direction, formats and schedule are agreed.'], ['Produce', 'Shoots and design production under one direction.'], ['Edit', 'Edits, motion and sound finished to brand standard.'], ['Deliver', 'Platform-ready files plus an organised library.']],
    timeline: 'Per production or as a ongoing arrangements for ongoing content. See Pricing.',
    pricing: 'Quote confirmed in writing after scoping.',
    faqs: [['Can you work with footage we already have?', 'Yes. Editing and motion can start from your existing material.'], ['Do you cover events?', 'Yes — event coverage is part of this practice. Dates are confirmed at booking.']]
  }
];

export const INDUSTRIES = [
  { name: 'Food & Hospitality', text: 'Identity, packaging and content for restaurants, bakeries and hospitality brands that live on presentation.' },
  { name: 'Finance', text: 'Credible digital presence and product interfaces for financial firms where trust is the product.' },
  { name: 'E-commerce & Retail', text: 'Stores and WhatsApp commerce flows built for how customers here actually buy.' },
  { name: 'Technology & SaaS', text: 'Product UI, dashboards, AI assistants and brand systems for technology companies.' },
  { name: 'Media & Entertainment', text: 'Brand films, motion identity, event coverage and content systems for media brands.' },
  { name: 'Logistics', text: 'Operational platforms and web presence for logistics and freight businesses.' },
  { name: 'Fashion & Lifestyle', text: 'Campaign visuals, film and identity for fashion and lifestyle labels.' }
];

export const PROCESS = [
  ['Listen', 'We start with your business, customers and constraints — not a template. You tell us the problem; we ask the questions that matter.'],
  ['Shape', 'Strategy, scope, timeline and price are agreed in writing before production begins. No surprises later.'],
  ['Create', 'Design, build and production happen in reviewed stages, so you see progress and can redirect early.'],
  ['Deliver', 'Launch, handover, documentation and support. You own the work and know how to use it.']
];

// Substantive expansions appended to the original article bodies.
export const ARTICLE_EXPANSIONS = {
  'brand-foundations': [
    'Start with positioning in one sentence: who you serve, what you do for them, and why you are the right choice. If that sentence is fuzzy, every design decision after it becomes a matter of taste instead of strategy — and taste-based decisions are why brands end up redesigned every year.',
    'Next, define the audience precisely. "Everyone" is not an audience. A bakery selling celebration cakes to busy parents in Lagos and a bakery supplying offices need different names, prices, photography and channels. The foundation work forces that choice before money is spent on visuals.',
    'Then document voice and message hierarchy: the three things you always say, why each matters, and the words you never use. When this exists, a website, a flyer and a WhatsApp broadcast all sound like the same business.',
    'Only then commission identity. A logo designed against a written foundation can be judged objectively: does it express the positioning, work at small sizes, and survive being printed in one colour? That is the checklist we work through before any design engagement.'
  ],
  'website-that-converts': [
    'Conversion starts above the fold. A visitor should learn what you do, who it is for and what to do next within seconds. If the hero is a slogan that could belong to any company, the visitor does the work you should have done — and most will not.',
    'Clarity belongs next to claims. A statement about quality means little on its own; specific services and defined deliverables mean a great deal. Place that detail where doubt appears: beside the offer, beside the contact form, beside the promise.',
    'Speed and mobile layout are conversion features, not technical niceties. Most Nigerian traffic is mobile, often on mid-range phones and variable networks. A page that loads slowly or hides its contact button behind a menu is a page that loses enquiries quietly.',
    'Finally, make the next step singular and obvious. One primary action per page — start a project, book a call, message on WhatsApp — repeated consistently. Pretty websites impress designers. Clear websites win customers.'
  ],
  'ai-for-small-business': [
    'The highest-value starting point is usually the inbox. Repeat questions about price, location, delivery and opening hours consume staff hours every day. An assistant trained on your actual business information can answer instantly and hand over to a human the moment judgement is needed.',
    'Second: follow-up. Quotes sent and never chased, enquiries answered late, customers who bought once and were never reminded. Automation that drafts, schedules and nudges — with a human approving anything sensitive — recovers revenue that is currently leaking.',
    'Third: internal paperwork. Summarising meetings, drafting routine documents, moving data between a form, a spreadsheet and a chat thread. Boring work, but it is where hours hide.',
    'What to avoid: automating judgement, hiding the fact that a customer is talking to a machine, and buying tools before mapping the workflow. Start with one repetitive process, measure the time it returns, then expand. That sequence is exactly how we scope automation work.'
  ],
  'video-for-social': [
    'Short video wins because it shows the thing itself. A product in motion, a kitchen in action, a founder explaining one thing well — these build trust faster than any caption. For businesses selling quality, showing beats telling.',
    'The format rewards consistency over production value. A clear phone video published weekly outperforms a cinematic film published once. What matters is a recognisable style, a strong first two seconds, and captions for sound-off viewing.',
    'Plan video as a system: one shoot day should produce a brand film, several short cuts, stills and quotes. That is how small teams sustain a channel without burning out — and it is how we structure content production for clients.',
    'Measure what matters: enquiries and saves, not just views. A video that sends ten people to WhatsApp is worth more than a viral clip that sends nobody anywhere.'
  ],
  'brand-voice': [
    'Voice is not a list of adjectives. "Friendly and professional" describes everyone and guides no one. A usable voice definition includes sentence length, vocabulary, how you handle bad news, and examples of lines you would and would never publish.',
    'Find it by auditing what already works: the WhatsApp replies customers respond to, the founder’s natural way of explaining the business, the phrases customers repeat back to you. The voice usually exists — it just is not documented.',
    'Then write the guardrails: three message pillars, a reason for each, banned words, and templates for recurring situations like pricing enquiries and complaints. New staff and freelancers can then sound like the brand from day one.',
    'Review it twice a year. As the business grows, the voice should mature without becoming unrecognisable. Consistency builds memory; memory builds preference.'
  ],
  'design-system': [
    'A design system is not a folder of pretty screens. It is the set of decisions — colour, type, spacing, components, states — documented once so every new screen is assembled, not reinvented. That is where the speed comes from.',
    'The cost of not having one shows up in development: five button styles, inconsistent forms, engineers guessing at hover states. Each guess is small; together they make a product feel unfinished and slow every release.',
    'Start small. Document the tokens and the ten components you use most, with their states and rules. A living system that covers 80% of screens beats a perfect library nobody maintains.',
    'Ownership matters. Assign someone to approve additions, or the system forks within months. Treat it as a product with users — your own designers and developers — and it will pay for itself in consistency and velocity.'
  ]
};

// Outcome-led framing per service: the result sold first, deliverables second.
export const SERVICE_OUTCOMES = {
  'brand-strategy-identity': {
    outcome: 'A brand customers recognise, remember and trust — everywhere it appears.',
    why: 'Identity is checked before quality is. A consistent, well-positioned brand raises the price you can charge and lowers the cost of every campaign, package and pitch that follows.',
    expect: 'A documented system your whole team can apply — not a logo file and good luck. Concepts are presented with rationale, and ownership is agreed in writing.'
  },
  'business-growth-consulting': {
    outcome: 'A clear, sequenced plan for growth — before you spend on design, ads or technology.',
    why: 'Most digital spend fails upstream: unclear offer, wrong audience, wrong order. Consulting fixes the decision first, so every naira after it works harder.',
    expect: 'Honest diagnosis, prioritised recommendations with costs and timelines, and a plan you own whether or not we implement it with you.'
  },
  'ui-ux-product-design': {
    outcome: 'A product people can use without thinking — and developers can build without guessing.',
    why: 'Every confusing flow is lost revenue and support cost. Research-led design converts more users and removes expensive redesign cycles during development.',
    expect: 'Evidence-based flows, a clickable prototype you can test before build, and a component system that keeps every future screen consistent.'
  },
  'web-ecommerce-development': {
    outcome: 'A fast, credible website or store that turns visitors into enquiries and sales.',
    why: 'Your website is where credibility is verified. A slow or dated site quietly taxes every referral, advert and social post that sends people to it.',
    expect: 'Mobile-first design, clean search-friendly structure, WhatsApp and contact paths that work, and launch checks with post-launch support.'
  },
  'software-product-engineering': {
    outcome: 'Software shaped around your operations — not workarounds shaped around someone else’s.',
    why: 'Spreadsheets and chat threads break as volume grows. A purpose-built system gives visibility, control and room to scale without adding headcount to manage chaos.',
    expect: 'Mapped workflows before code, iterative builds with regular reviews, documented handover and a support path after launch.'
  },
  'ai-automation-integration': {
    outcome: 'Repetitive work handled automatically; your team’s time returned to judgement.',
    why: 'Repeat questions, slow first responses and manual data entry leak revenue daily. Automation removes that drag while keeping a human in charge of anything sensitive.',
    expect: 'An honest audit of what is worth automating, assistants tested against real enquiries, and clear handover rules — no AI theatre.'
  },
  'messaging-social-commerce': {
    outcome: 'WhatsApp turned from scattered chats into a structured sales and support channel.',
    why: 'African customers already buy in chat. Businesses that structure that channel — catalogue, qualification, follow-up, handover — convert demand competitors lose in personal phones.',
    expect: 'Entry points across your site and social, designed ordering flows, automated first responses and templates your team can run daily.'
  },
  'content-media-production': {
    outcome: 'Film, motion and social content with one creative direction — a system, not one-offs.',
    why: 'Consistent, professional content compounds: it builds recognition, proves quality and keeps your channels alive between campaigns instead of going silent.',
    expect: 'Planned production, platform-ready formats, captions and covers included, and an organised asset library you can reuse.'
  }
};

// Practice-level outcome statements.
export const PRACTICE_DETAIL = {
  strategy: {
    statement: 'We help businesses establish their identity, direction and digital experience.',
    outcome: 'Look established. Sound clear. Get chosen.',
  },
  technology: {
    statement: 'We design, develop and integrate the technology that helps businesses operate and grow — platforms, business software, intelligent automation and connected customer experiences, not just websites.',
    outcome: 'Sell online. Operate smarter. Respond instantly.',
  },
  media: {
    statement: 'We create the visual and digital content that helps businesses communicate their identity and message — one integrated production offer.',
    outcome: 'Be seen. Be remembered. Stay consistent.',
  }
};

export const MEDIA_CAPABILITIES = [
  ['Video Editing', 'Footage shaped into clear, watchable stories with sound, captions and platform cuts.'],
  ['Professional Videography', 'Brand films, interviews and event coverage shot with intent, not hope.'],
  ['Motion Design', 'Logo animation, explainers and social motion that make identity move.'],
  ['Creative Direction', 'One direction across film, photography and design so everything belongs together.'],
  ['Digital Content Creation', 'Social-first content planned as a system your channels can sustain.'],
  ['Graphic Design', 'Campaign visuals, covers and templates held to the same brand standard.']
];
