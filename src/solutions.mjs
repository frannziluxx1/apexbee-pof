// Apex Bee — solution landing pages + industry detail content.
//
// Each solution is a focused entry point into one parent service (see
// data.mjs SERVICES). `service` is the parent service slug and is also the
// value used for contact-form preselection (/contact/?service=<service>).
// `practice` mirrors the parent service practice key.
// existing WORK ids in content.json only; an empty array means no published
// completed-work claim is made for that solution. Prices are mentioned only where
// everything else is scoped and quoted in writing.

export const SOLUTIONS = [
  {
    slug: 'ecommerce-website-development',
    title: 'E-commerce Website Development',
    service: 'web-ecommerce-development',
    practice: 'technology',
    short: 'Online stores for Nigerian retailers: mobile-first product pages, clear pricing, delivery options and WhatsApp ordering built in for growing brands.',
    h1: 'An online store your customers can actually buy from',
    lead: 'We design and build e-commerce websites for Nigerian and African retailers — fast on mid-range phones, clear about price and delivery, and connected to WhatsApp for the customers who would rather chat than check out.',
    problem: 'Many stores lose sales before checkout: product pages that hide the price, delivery fees revealed at the last step, pages that crawl on mobile data, and no way to ask a quick question. Customers do not complain — they screenshot the product, message a competitor, or simply leave. A store has to answer price, availability, delivery and trust questions in seconds.',
    who: [
      'Retailers selling through Instagram and WhatsApp who need a proper storefront',
      'Shops whose current store is slow, dated or hard to update',
      'Brands launching a product line that needs online ordering from day one'
    ],
    deliverables: [
      'Store structure: categories, product pages, search and filters matched to your catalogue size',
      'Mobile-first product pages with price, variants, stock status and delivery information up front',
      'Checkout and payment setup agreed at scoping, using accounts held in your business name',
      'Delivery and pickup options configured for the areas you actually serve',
      'WhatsApp ordering and enquiry entry points on product and cart pages',
      'Product upload structure, basic training and SEO foundations (clean URLs, metadata, sitemap)'
    ],
    process: [
      ['Catalogue and operations review', 'We map your products, pricing, delivery areas and how orders are fulfilled today, so the store matches your operations instead of fighting them.'],
      ['Design', 'Product, category and checkout layouts are designed around your brand and tested against real product data, not placeholder items.'],
      ['Build and load', 'The store is built, payment and delivery options are configured, and your initial catalogue is loaded in the agreed structure.'],
      ['Test and launch', 'We test complete orders on phones — browse, pay, confirm, fulfil — then launch with handover and post-launch support.']
    ],
    faqs: [
      ['Can customers order through WhatsApp instead of checkout?', 'Yes. Many Nigerian customers prefer to confirm availability or delivery in chat first. We build WhatsApp entry points into product pages and can structure chat ordering alongside normal checkout, so both paths land in one workflow.'],
      ['How much does an online store cost?', 'It depends on scope. Message us on WhatsApp with your goal and timeline and we will reply with a written quote after scoping — press Send in WhatsApp to complete your enquiry.'],
      ['Will I be able to add products myself?', 'Yes. Where a CMS or store admin is part of the scope, we set up the product structure and train your team to add products, update prices and mark items out of stock without calling a developer.']
    ],
    relatedSolutions: ['whatsapp-business-integration', 'landing-page-design'],
    
  },
  {
    slug: 'corporate-website-development',
    title: 'Corporate Website Development',
    service: 'web-ecommerce-development',
    practice: 'technology',
    short: 'Corporate websites that make Nigerian companies look established: clear services, capabilities and contact paths that work for serious companies.',
    h1: 'A corporate website that stands up to due diligence',
    lead: 'Partners, clients and procurement teams check your website before they reply to your proposal. We build corporate sites that present your services and capabilities clearly — so the first impression matches the company you actually run.',
    problem: 'A dated or thin corporate site quietly undermines good work: services described in vague language, no named projects, no leadership, contact details buried or missing. For companies bidding for contracts or entering partnerships, that gap between real capability and online presentation costs credibility at exactly the moment it is being assessed.',
    who: [
      'Established companies whose website no longer matches their size or ambition',
      'Firms preparing for partnerships, tenders or expansion into new markets',
      'Businesses replacing a template site that says nothing specific about them'
    ],
    deliverables: [
      'Information architecture: services, sectors, about, leadership, careers and contact structure',
      'Service pages written around what buyers need to verify, not internal department names',
      'Capability and approach sections describing what you offer and how you work',
      'Responsive design across phone, tablet and desktop, in your brand system',
      'Contact, enquiry and WhatsApp paths with form handling agreed at scoping',
      'SEO foundations, analytics setup and launch checks with handover'
    ],
    process: [
      ['Positioning and content plan', 'We agree who the site must convince and what information they need, then plan pages and content before any design.'],
      ['Design', 'Layouts are designed around your brand and content, with review points before build begins.'],
      ['Build', 'Clean, fast, accessible pages built with real content — no lorem ipsum left for launch week.'],
      ['Launch and support', 'Redirects from old URLs, search-engine basics, analytics and post-launch support are handled as part of launch.']
    ],
    faqs: [
      ['Do you write the content, or do we?', 'We structure and refine content with you, and can draft from interviews and your existing materials. Final claims — credentials, clients, figures — always come from your business and are approved by you before publishing.'],
      ['How much does a corporate website cost?', 'It depends on scope. Message us on WhatsApp with your goal and timeline and we will reply with a written quote after scoping — press Send in WhatsApp to complete your enquiry.'],
      ['Can you rebuild our site without losing our search rankings?', 'We plan URL redirects from the old site to the new one and preserve page titles and structure where they already work. No honest agency can guarantee rankings, but a planned migration avoids the common, avoidable losses.']
    ],
    relatedSolutions: ['website-redesign', 'brand-identity-design'],
    
  },
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    service: 'software-product-engineering',
    practice: 'technology',
    short: 'Custom web applications, dashboards and business systems for Nigerian companies that have outgrown spreadsheets and chat threads. Built in reviewed stages.',
    h1: 'Software shaped around how your business actually runs',
    lead: 'When off-the-shelf tools force workarounds, we design and build the system that fits: internal dashboards, customer portals, operations platforms and the integrations that connect them to the tools you already use.',
    problem: 'Operations run on spreadsheets, personal phones and memory work until volume grows — then orders are missed, records disagree, and nobody can see the full picture. Generic software often solves a different business’s problem and makes your team adapt to it. Custom software starts from your workflows, roles and data, and removes the manual steps that break first.',
    who: [
      'Businesses whose operations have outgrown spreadsheets and chat-based tracking',
      'Founders building a digital product who need a disciplined first version',
      'Teams that need internal tools, portals or dashboards with proper permissions'
    ],
    deliverables: [
      'Requirements and workflow mapping: users, roles, data and approval paths documented before code',
      'System architecture and interface designs for every user role',
      'Built web application with authentication, permissions and audit-friendly records',
      'API and third-party integrations confirmed during scoping',
      'Testing against real operational scenarios, deployment and documentation',
      'Training, support and an iteration plan for the next phase'
    ],
    process: [
      ['Scope', 'We map workflows, roles and data with the people who do the work, and agree milestones in writing before build.'],
      ['Prototype', 'Key flows are prototyped and reviewed early, when changes are still cheap.'],
      ['Build in stages', 'Development proceeds in reviewed stages, so you see working software throughout rather than at the end.'],
      ['Deploy and support', 'Launch, training, documentation and a support path — with ownership terms agreed in writing.']
    ],
    faqs: [
      ['How is custom software priced?', 'Per scope, after discovery. Cost depends on the number of user roles, workflows and integrations, so a fixed price before mapping your operations would be a guess. You receive milestones and pricing in writing before build begins; message us on WhatsApp for our engagement models.'],
      ['Can you integrate with tools we already use?', 'Usually, where those tools provide an API or export. We confirm each integration during scoping and flag any tool that cannot connect cleanly, so there are no surprises mid-build.'],
      ['Who owns the code and data?', 'Ownership and usage terms are agreed in writing before work begins. Your business data remains yours, and we document how the system is deployed and maintained.']
    ],
    relatedSolutions: ['business-automation-systems', 'ai-business-automation'],
    
  },
  {
    slug: 'ai-business-automation',
    title: 'AI Business Automation',
    service: 'ai-automation-integration',
    practice: 'technology',
    short: 'AI assistants and workflow automation for Nigerian businesses: instant answers to repeat questions, with humans handling judgement. Tested before launch.',
    h1: 'AI that removes repetitive work — not your team',
    lead: 'We build AI assistants and automations around the work that actually eats your team’s day: repeat enquiries, slow first responses, manual follow-up and data copied between tools. Anything needing judgement routes to a person, with context.',
    problem: 'Staff spend hours answering the same questions about price, location, delivery and opening hours, while serious enquiries wait behind them. After hours, nobody answers at all. Meanwhile quotes go unchased and information is re-typed between forms, spreadsheets and chats. That is the work automation should remove — carefully, and without pretending a machine is a person.',
    who: [
      'Businesses receiving more repeat enquiries than the team can answer quickly',
      'Teams copying data between systems or chasing follow-ups by hand',
      'Owners who want practical AI value without buying tools nobody adopts'
    ],
    deliverables: [
      'Automation audit: which repetitive work is worth automating, and what stays human',
      'AI assistant configured on your approved business information, prices and policies',
      'Workflow automations connecting your forms, inbox, spreadsheets or CRM where APIs allow',
      'Human handover rules with conversation context passed to your team',
      'Testing against real enquiry scenarios before launch, including questions it must not answer',
      'Team guidance on use, limits and how to update the assistant’s knowledge'
    ],
    process: [
      ['Audit', 'We review real enquiries and workflows to find repetitive work worth automating — and say plainly where AI would not help.'],
      ['Design', 'Flows, tone, approved answers and escalation rules are agreed with you before anything is built.'],
      ['Build and test', 'The assistant and automations are tested against real questions, including edge cases and complaints.'],
      ['Improve from usage', 'After launch we review actual conversations and refine answers, routing and coverage.']
    ],
    faqs: [
      ['Will an AI assistant replace my staff?', 'No. It handles repeat questions and routine steps instantly, then hands everything else to your team with the conversation history attached. Your people spend their time on judgement, relationships and closing — not on “how much is delivery?” for the fortieth time.'],
      ['What happens when the AI does not know an answer?', 'It says so and routes the customer to a human. We configure assistants on your approved information and test the boundaries, because a confident wrong answer about price or policy costs more than a short wait.'],
      ['How is this priced?', 'Per scope, after the audit. A single assistant on one channel is a different build from multi-step automations across several tools. You get the scope and price in writing before build; message us on WhatsApp for engagement models.']
    ],
    relatedSolutions: ['whatsapp-business-integration', 'business-automation-systems'],
    
  },
  {
    slug: 'whatsapp-business-integration',
    title: 'WhatsApp Business Integration',
    service: 'messaging-social-commerce',
    practice: 'technology',
    short: 'WhatsApp integration for Nigerian businesses: catalogue, ordering, automated first replies and team workflows customers already use, with clear team handover.',
    h1: 'Turn WhatsApp chats into a structured sales channel',
    lead: 'Your customers already buy on WhatsApp. We connect your website, store and team workflow to it — catalogue, ordering flows, automated first responses and clear handover — so enquiries stop getting lost across personal phones.',
    problem: 'For many Nigerian businesses, sales live in scattered chats: orders on staff members’ personal numbers, prices quoted differently each time, follow-ups forgotten, and no record when someone is off duty. Customers expect a fast reply in the app they already use; a business without structure behind that chat loses orders it never even sees.',
    who: [
      'Retailers and service businesses whose customers prefer chat to forms or checkout',
      'Teams losing enquiries across personal phones with no shared record',
      'Online stores that want chat ordering alongside normal checkout'
    ],
    deliverables: [
      'WhatsApp entry points across your website, store and social profiles, with prefilled enquiry messages',
      'Catalogue and ordering flow design matched to how you fulfil',
      'Automated greetings, opening-hours replies and answers to repeat questions',
      'Qualification questions that collect what your team needs before replying',
      'Human handover and shared team workflow, with reply templates for common situations',
      'Order and enquiry tracking structure so chats become records, not memories'
    ],
    process: [
      ['Map', 'We map how customers currently enquire, order and pay, and where conversations get dropped.'],
      ['Design', 'Flows, messages, catalogue structure and handover rules are designed and approved by you.'],
      ['Connect', 'Website, store and messaging are integrated and tested with real enquiry scenarios.'],
      ['Train', 'Your team receives templates and a clear daily workflow for handling chats.']
    ],
    faqs: [
      ['Do customers need to install anything or create an account?', 'No. They use the WhatsApp already on their phone. The structure — catalogue, automation, tracking — sits on your side of the conversation.'],
      ['What is the difference between click-to-chat and the WhatsApp Business Platform?', 'Click-to-chat links and a business profile are the simple starting point. The official WhatsApp Business Platform (API) adds multi-agent inboxes, automation at scale and notifications, but involves Meta approval and per-conversation costs charged by providers. We explain both honestly at scoping and recommend the level your volume justifies.'],
      ['Can WhatsApp ordering connect to our online store?', 'Yes. Chat ordering and store checkout can run as one system, with product links, order confirmations and follow-up moving between the two. See also our e-commerce website development solution.']
    ],
    relatedSolutions: ['ecommerce-website-development', 'ai-business-automation'],
    
  },
  {
    slug: 'brand-identity-design',
    title: 'Brand Identity Design',
    service: 'brand-strategy-identity',
    practice: 'strategy',
    short: 'Brand identity design for Nigerian businesses: positioning, logo suite, colour and type systems, and guidelines your team can use, from positioning outward.',
    h1: 'An identity that makes your business easy to recognise and choose',
    lead: 'We build brand identities from positioning outward — logo, colour, typography and guidelines as one system — so your packaging, website, social profiles and documents finally look like they come from the same company.',
    problem: 'Inconsistent branding taxes every sale: a logo that undersells the product, different colours on every flyer, social pages that look unrelated to the shopfront. Customers read that inconsistency as risk. Identity work fixes the system underneath, so each new asset strengthens recognition instead of diluting it.',
    who: [
      'Founders launching a business or product that needs to look established from day one',
      'Established businesses whose identity no longer matches their quality or prices',
      'Companies expanding into new locations, markets or product lines'
    ],
    deliverables: [
      'Positioning statement and audience definition agreed before design begins',
      'Logo suite: primary, secondary and mark, in the file formats your team and printers need',
      'Colour palette and typography system with usage rules',
      'Brand guidelines document covering logo use, colour, type, imagery and tone',
      'Stationery and collateral templates for everyday documents',
      'Social profile, cover and template assets in the new identity'
    ],
    process: [
      ['Discovery', 'We learn what the brand stands for, who it serves and where it competes.'],
      ['Strategy', 'Positioning, audience and messaging are agreed in writing before design.'],
      ['Identity design', 'Typically 2–3 focused directions, each with a clear rationale, refined into one system.'],
      ['Guidelines and handover', 'Everything is documented and handed over so your team can apply the brand correctly.']
    ],
    faqs: [
      ['How much does brand identity design cost?', 'It depends on scope. Message us on WhatsApp with your goal and timeline and we will reply with a written quote after scoping — press Send in WhatsApp to complete your enquiry.'],
      ['Can you refresh our existing brand instead of starting over?', 'Yes. A refresh keeps the recognition you have built while fixing consistency, legibility and quality. We assess what equity the current identity holds before recommending how far to move.'],
      ['Will we own the final logo and files?', 'Yes. Ownership and usage terms are agreed in writing before work begins, and you receive the final files in the formats needed for print, web and social.']
    ],
    relatedSolutions: ['ui-ux-product-design', 'social-media-content-production'],
    
  },

  {
    slug: 'ui-ux-product-design',
    title: 'UI/UX Product Design',
    service: 'ui-ux-product-design',
    practice: 'technology',
    short: 'UI/UX design for Nigerian digital products: research, flows, prototypes and design systems developers can build without guessing, before development begins.',
    h1: 'Product design that removes friction before you pay to build it',
    lead: 'We research users, map flows, wireframe, prototype and systematise interfaces for websites, apps and dashboards — so development is faster, and the people using your product succeed without instructions.',
    problem: 'Products fail quietly at the interface: sign-up flows that ask too much, dashboards nobody can read, screens that behave differently each time. Developers then improvise design decisions during build, and every inconsistency becomes rework. Design done properly up front is cheaper than redesign after launch — and it is where conversion is won or lost.',
    who: [
      'Startups designing a first product or MVP before committing to development',
      'Businesses redesigning a website, app or dashboard users struggle with',
      'Teams that need a design system before scaling development or hiring'
    ],
    deliverables: [
      'Research summary: users, tasks, constraints and the flows that matter most',
      'User flows and wireframes that fix structure and logic before visual design',
      'High-fidelity interface designs for phone and desktop, including empty, error and loading states',
      'Clickable prototype for stakeholder review and user testing',
      'Design system: colour, type, spacing and reusable components with usage rules',
      'Developer handover with specs, assets and behaviour notes'
    ],
    process: [
      ['Research', 'Users, tasks and business constraints are understood first; assumptions are written down, not hidden.'],
      ['Structure', 'Flows and wireframes settle what happens in what order before anyone debates colours.'],
      ['Design', 'Interfaces are designed as a system of components, so new screens stay consistent by default.'],
      ['Prototype and handover', 'Key journeys are tested as prototypes, then handed to developers with clear specifications.']
    ],
    faqs: [
      ['Do you design for mobile and desktop?', 'Yes. Responsive behaviour is designed for the screen sizes your users actually have — in Nigeria that usually means mobile-first, with desktop layouts designed rather than stretched.'],
      ['Can you work with our existing developers?', 'Yes. Handover includes component documentation, states and assets in the formats your team uses, and we stay available for design questions during build where the scope includes it.'],
      ['How much does product design cost?', 'It depends on scope. Message us on WhatsApp with your goal and timeline and we will reply with a written quote after scoping — press Send in WhatsApp to complete your enquiry.']
    ],
    relatedSolutions: ['custom-software-development', 'website-redesign'],
    
  },
  {
    slug: 'video-media-production',
    title: 'Video & Media Production',
    service: 'content-media-production',
    practice: 'media',
    short: 'Brand films, videography, event coverage and motion design for Nigerian brands — planned as one system, delivered platform-ready from one planned shoot.',
    h1: 'Video that proves quality instead of just claiming it',
    lead: 'We plan, shoot and edit brand films, product video, event coverage and motion design under one creative direction — then deliver every format your channels need, from a website hero film to vertical social cuts.',
    problem: 'Good businesses often have no usable video, or a folder of raw footage nobody has edited. One-off clips made without direction look unrelated to the brand, and a single expensive film with no short cuts does nothing for weekly social channels. Video works when it is planned as a system: one shoot producing assets for the site, sales conversations and social.',
    who: [
      'Brands launching a product, location or campaign that needs film',
      'Businesses with events, facilities or processes worth showing, not describing',
      'Teams holding good footage that needs editing, motion and direction'
    ],
    deliverables: [
      'Creative direction and shot plan tied to a business goal, agreed before the shoot day',
      'Professional videography: brand film, interviews, product and event coverage as scoped',
      'Edited films with sound, captions and colour finished to brand standard',
      'Platform-ready cuts: website, YouTube, Instagram and TikTok formats from the same production',
      'Motion graphics and logo animation where the scope includes them',
      'Organised asset library of final files and selected stills for reuse'
    ],
    process: [
      ['Direct', 'Purpose, audience, formats and schedule are agreed; locations, people and props are planned before the day.'],
      ['Produce', 'Shooting under one creative direction, capturing the hero film and social cuts in the same session.'],
      ['Edit', 'Edits, motion, sound and captions are finished and reviewed with you at agreed stages.'],
      ['Deliver', 'Platform-ready files plus an organised library, so next month’s content does not start from zero.']
    ],
    faqs: [
      ['Can you work with footage we already have?', 'Yes. Editing, motion graphics and re-cutting for social can start from your existing material. We review what you hold first and tell you honestly what is usable and what needs a reshoot.'],
      ['Do you cover events?', 'Yes — conferences, launches, festivals and corporate events are part of this practice. Dates, locations and deliverables are confirmed at booking, and travel outside our base is scoped into the quote.'],
      ['How is video production priced?', 'Per production, based on shoot days, crew, locations and edit volume, or as ongoing content under our ongoing arrangements. You receive the scope and price in writing before booking; message us on WhatsApp for engagement models.']
    ],
    relatedSolutions: ['social-media-content-production', 'brand-identity-design'],
    
  },
  {
    slug: 'social-media-content-production',
    title: 'Social Media Content Production',
    service: 'content-media-production',
    practice: 'media',
    short: 'Social media content production for Nigerian brands: planned photo, video and design sets your channels can sustain every week without the daily scramble.',
    h1: 'A month of social content, produced as one system',
    lead: 'We plan and produce social content — short video, photography direction, campaign visuals and templates — in batches, so your Instagram, TikTok and WhatsApp channels stay consistent without a daily scramble.',
    problem: 'Most brand accounts post in bursts: a campaign, then silence, then random flyers from whoever is free. Inconsistent quality and long gaps tell followers the business is not serious, and the algorithm is not the main problem — the production system is. Content has to be planned, shot and designed in batches a small team can actually sustain.',
    who: [
      'Brands whose channels go silent between campaigns',
      'Businesses launching on social that need a recognisable, consistent look',
      'Teams with products or premises worth showing but no production capacity'
    ],
    deliverables: [
      'Monthly content plan tied to offers, seasons and business goals — not filler posts',
      'Batch-produced short video and photo content from planned shoot sessions',
      'Campaign and promotional visual sets in your brand system',
      'Captions, covers and posting-ready files for each platform format',
      'Reusable templates your team can update for routine announcements',
      'Organised content library so strong assets get reused, not lost'
    ],
    process: [
      ['Plan', 'Themes, formats and a posting rhythm your team can sustain are agreed for the period.'],
      ['Produce in batches', 'Shoot and design sessions create weeks of content under one creative direction.'],
      ['Edit and package', 'Edits, captions, covers and platform formats are finished and reviewed together.'],
      ['Review and refine', 'We look at what drove enquiries and saves — not just views — and adjust the next batch.']
    ],
    faqs: [
      ['Do you manage posting and replies as well?', 'Production is the core offer. Posting support and community management can be scoped where you need it, but many clients prefer to post and reply themselves using the packaged content and templates. We agree the split in writing.'],
      ['How much content do we get?', 'That is set in the scope — typically a planned batch per production cycle, sized to your posting rhythm and channels. We would rather agree a volume you can sustain than sell a package that collapses after month one.'],
      ['How is this priced?', 'As a per-batch production or ongoing under our ongoing arrangements for brands that want a standing content team. See Pricing for engagement models; exact scope and price are confirmed before production.']
    ],
    relatedSolutions: ['video-media-production', 'brand-identity-design'],
    
  },
  {
    slug: 'website-redesign',
    title: 'Website Redesign',
    service: 'web-ecommerce-development',
    practice: 'technology',
    short: 'Website redesign for Nigerian businesses: keep what works, fix speed, clarity and mobile experience, and protect search visibility, from audit to relaunch.',
    h1: 'Redesign the website that is underselling your business',
    lead: 'We audit what your current site does well, then rebuild it for speed, clarity and mobile buyers — preserving the URLs and search equity you have earned, and replacing the parts that lose enquiries.',
    problem: 'A website built years ago now loads slowly on phones, hides contact options, describes services you no longer offer and looks nothing like the business you have become. Referrals check it and hesitate. A redesign has to fix presentation and performance without throwing away existing content, rankings and customer habits in the process.',
    who: [
      'Businesses whose site looks dated beside competitors and current pricing',
      'Companies that have changed offer, audience or brand since the site was built',
      'Owners getting traffic that does not turn into enquiries or sales'
    ],
    deliverables: [
      'Audit of the current site: content, speed, mobile experience, search structure and conversion paths',
      'Keep / fix / remove plan agreed with you before design begins',
      'New responsive design in your current or refreshed brand identity',
      'Rebuilt pages with clearer services and contact or WhatsApp paths',
      'URL redirect map from old pages to new, with metadata and sitemap in place',
      'Launch checks, analytics continuity and post-launch support'
    ],
    process: [
      ['Audit', 'We review the existing site and analytics where available, and identify what must be preserved.'],
      ['Plan and design', 'New structure and layouts are designed around current services and buyers, not the old sitemap.'],
      ['Build and migrate', 'Pages are rebuilt with real content; redirects and metadata are prepared alongside.'],
      ['Launch carefully', 'The switch is checked page by page, with post-launch monitoring and support included in scope.']
    ],
    faqs: [
      ['Will a redesign hurt our Google rankings?', 'A planned redesign protects them: old URLs redirect to their new equivalents, titles and content that already perform are carried over, and the sitemap is resubmitted. Rankings can move briefly after any migration, and nobody can honestly guarantee positions — but avoidable losses come from skipping the redirect plan, which we do not skip.'],
      ['How much does a website redesign cost?', 'It depends on scope. Message us on WhatsApp with your goal and timeline and we will reply with a written quote after scoping — press Send in WhatsApp to complete your enquiry.'],
      ['Do we need new content and photos?', 'Often some, rarely all. The audit identifies what can be reused, what needs rewriting and where new photography or video would change results. You approve that list before it becomes cost.']
    ],
    relatedSolutions: ['corporate-website-development', 'ui-ux-product-design'],
    
  },
  {
    slug: 'landing-page-design',
    title: 'Landing Page Design',
    service: 'web-ecommerce-development',
    practice: 'technology',
    short: 'Landing pages for Nigerian campaigns and launches: one offer, one action, fast on mobile, wired to WhatsApp, forms and analytics for launches and campaigns.',
    h1: 'One page, one offer, one obvious next step',
    lead: 'For a launch, campaign, event or single product, a focused landing page outperforms sending ad traffic to your homepage. We design and build pages that state the offer plainly, prove it, and make enquiry effortless on a phone.',
    problem: 'Campaign traffic sent to a general homepage has to hunt for the offer it clicked on — and mostly does not. Pages that try to say everything convert nothing: multiple competing actions, no price or date, slow loading on mobile data, and no tracking to tell you which advert produced which enquiry.',
    who: [
      'Businesses running adverts or promotions that need a page built for one offer',
      'Founders launching a product, waitlist or event registration',
      'Companies testing a new service before committing to a full website section'
    ],
    deliverables: [
      'Page structure built around one offer and one primary action',
      'Headline, offer detail, pricing or date information and objection-handling sections in plain language',
      'Mobile-first design that loads fast on variable networks',
      'Enquiry paths: form, WhatsApp click-to-chat, call or checkout as the offer requires',
      'Analytics and campaign tracking setup so results are measurable',
      'Thank-you and follow-up flow, so enquiries do not end at submission'
    ],
    process: [
      ['Offer review', 'We clarify the audience, the single action and the offer detail available before designing anything.'],
      ['Design and copy structure', 'Layout and message order are designed together; claims come from your business and are approved by you.'],
      ['Build', 'A fast, accessible page built with tracking and enquiry paths wired in.'],
      ['Launch and learn', 'We check the full journey from advert click to enquiry, then refine from real response data where scope includes it.']
    ],
    faqs: [
      ['How is a landing page different from our website homepage?', 'A homepage serves every visitor and every service. A landing page serves one campaign and one decision, with navigation and distractions removed. That focus is exactly why it converts campaign traffic better.'],
      ['Can the page take payments or bookings?', 'Where the offer requires it, yes — payment or booking steps can be integrated using accounts held in your business name, agreed at scoping. For many Nigerian offers, a WhatsApp enquiry path converts better than a form, and we will say so if that is the case.'],
      ['How much does a landing page cost?', 'It depends on scope. Message us on WhatsApp with your goal and timeline and we will reply with a written quote after scoping — press Send in WhatsApp to complete your enquiry.']
    ],
    relatedSolutions: ['ecommerce-website-development', 'website-redesign'],
    
  },
  {
    slug: 'business-automation-systems',
    title: 'Business Automation Systems',
    service: 'software-product-engineering',
    practice: 'technology',
    short: 'Business automation systems for Nigerian companies: connected workflows for orders, approvals, records and reporting without re-typing, with approvals built in.',
    h1: 'Connect the workflows your team currently holds together by hand',
    lead: 'We design automation systems that move information between your forms, spreadsheets, inbox, store and internal tools — with approvals, reminders and records built in, so routine operations run without constant chasing.',
    problem: 'Growth exposes manual glue work: orders copied from chat to spreadsheet, approvals waiting in one person’s inbox, invoices raised from memory, reports assembled by hand every month. Each handoff is a delay and a chance for error. Automation systems replace that glue with defined workflows — while keeping people in control of decisions that need judgement.',
    who: [
      'Operations teams re-typing the same information into several tools',
      'Businesses where approvals, follow-ups or reporting depend on one person remembering',
      'Companies that have bought software tools that do not talk to each other'
    ],
    deliverables: [
      'Workflow audit: current handoffs, delays and error points mapped with your team',
      'Automation design: triggers, rules, approvals and exception paths agreed before build',
      'Connected workflows between your existing tools where APIs or exports allow',
      'Internal dashboards or record systems where no existing tool fits the job',
      'Notifications and reminders for approvals, deadlines and overdue follow-ups',
      'Documentation, training and a support path, with manual override where judgement matters'
    ],
    process: [
      ['Audit', 'We trace real work end to end — an order, an approval, a report — and find where it stalls or breaks.'],
      ['Design', 'The target workflow, rules and exception handling are documented and approved by you.'],
      ['Build and connect', 'Automations and any supporting internal tools are built in stages and tested on real cases.'],
      ['Train and improve', 'Your team is trained on the new workflow, and we refine rules from actual usage.']
    ],
    faqs: [
      ['How is this different from AI business automation?', 'This solution is about deterministic systems: when X happens, do Y, notify Z, record it. AI automation adds assistants that understand language and answer customers. Many businesses need the systems first; the two combine well, and we will recommend the order honestly.'],
      ['Will automation work with the tools we already pay for?', 'Usually, where those tools offer an API, webhooks or reliable exports. We confirm each connection during the audit and flag tools that would need replacing, with costs, before you commit.'],
      ['How is it priced?', 'Per scope, after the workflow audit. The number of workflows, tools and exception cases decides the build, so pricing follows the map rather than preceding it. See Pricing for engagement models.']
    ],
    relatedSolutions: ['ai-business-automation', 'custom-software-development'],
    
  }
];

// Industry name (as in data.mjs INDUSTRIES) -> URL slug for /industries/<slug>/.
export const INDUSTRY_SLUGS = {
  'Food & Hospitality': 'food-hospitality',
  'Finance': 'finance',
  'E-commerce & Retail': 'ecommerce-retail',
  'Technology & SaaS': 'technology-saas',
  'Media & Entertainment': 'media-entertainment',
  'Logistics': 'logistics',
  'Fashion & Lifestyle': 'fashion-lifestyle'
};

// Sector detail keyed by industry slug. `serviceSlugs` reference data.mjs
// SERVICES; sector focus areas live on the INDUSTRIES entry.
export const INDUSTRY_DETAIL = {
  'food-hospitality': {
    slug: 'food-hospitality',
    lead: 'Restaurants, bakeries, cafés and hospitality brands sell with their eyes first. We build the identity, packaging, ordering paths and content that make food look as good as it tastes — and make ordering effortless.',
    needs: [
      'Identity and packaging that survive delivery bags, shelf display and phone screens',
      'Menus and price lists customers can read quickly, updated without a designer each time',
      'WhatsApp and online ordering flows matched to kitchen capacity and delivery areas',
      'Consistent food photography and social content that keeps channels appetising between promotions'
    ],
    serviceSlugs: ['brand-strategy-identity', 'messaging-social-commerce', 'content-media-production'],
    faqs: [
      ['Can you help with packaging as well as the brand?', 'Yes. Packaging sits inside brand identity work: labels, boxes, bags and menus designed as one system with the logo and colours, with print-ready files and supplier guidance agreed in scope.'],
      ['Our customers order on WhatsApp. Do we still need a website?', 'Often a focused site helps even then: it carries your menu, prices, locations and story where Google and new customers can find them, and routes orders into the WhatsApp flow you already run. We will scope the smallest useful version, not a brochure nobody updates.']
    ]
  },
  'finance': {
    slug: 'finance',
    lead: 'In finance, trust is the product. We design credible corporate presence and clear product interfaces for financial firms — where every vague claim and confusing screen costs confidence.',
    needs: [
      'Corporate websites that present services, leadership and credentials for due-diligence checks',
      'Product and dashboard interfaces that make balances, fees and actions unambiguous',
      'Brand systems that look established without looking identical to every competitor',
      'Content and explainers that educate customers without overpromising returns'
    ],
    serviceSlugs: ['web-ecommerce-development', 'ui-ux-product-design', 'business-growth-consulting'],
    faqs: [
      ['How do you handle regulated claims in financial content?', 'Carefully, and with you in control. We structure and draft content, but every claim about products, returns or licensing comes from your firm, is approved by you, and is worded to match what you can substantiate. We do not invent credentials or performance figures.'],
      ['Can you redesign a customer dashboard or portal?', 'Yes. UI/UX product design covers research, flows, prototypes and design systems for dashboards and portals, handed over to your developers or built with our software team where scoped.']
    ]
  },
  'ecommerce-retail': {
    slug: 'ecommerce-retail',
    lead: 'Nigerian retail runs on phones, social discovery and chat. We build stores and WhatsApp commerce flows around that reality — clear prices, honest delivery information and checkout that respects mobile data.',
    needs: [
      'Mobile-first stores with price, stock and delivery costs visible before checkout',
      'WhatsApp ordering and support structured so chats become tracked orders',
      'Product content and campaign visuals that sell without misleading photography',
      'Automation for order confirmations, follow-ups and repeat-customer reminders'
    ],
    serviceSlugs: ['web-ecommerce-development', 'messaging-social-commerce', 'ai-automation-integration'],
    faqs: [
      ['We sell mainly on Instagram. What would a store add?', 'A store gives you a catalogue you control, searchable product pages Google can index, and checkout that does not depend on replying to every DM manually. Instagram and WhatsApp stay as discovery and support channels, connected to the store rather than replaced by it.'],
      ['Can you help reduce abandoned checkouts?', 'We address the usual causes in the build itself: delivery costs shown early, guest checkout, fast mobile pages, WhatsApp help on product pages and follow-up flows. We will not promise a specific conversion figure — anyone who does is guessing with your money.']
    ]
  },
  'technology-saas': {
    slug: 'technology-saas',
    lead: 'Technology companies need product clarity as much as engineering. We design interfaces, dashboards, AI assistants and brand systems that help SaaS and tech teams explain, sell and support their products.',
    needs: [
      'Product UI and design systems that keep growing feature sets consistent',
      'Marketing sites that explain a technical product in buyer language',
      'AI support assistants and onboarding flows that reduce repetitive tickets',
      'Brand identity that distinguishes the company in a crowded category'
    ],
    serviceSlugs: ['ui-ux-product-design', 'software-product-engineering', 'ai-automation-integration'],
    faqs: [
      ['Can you work alongside our in-house engineers?', 'Yes. Design handover includes components, states and specifications your team can build from, and we can stay involved for design review during development where the scope includes it.'],
      ['Do you build the product as well as design it?', 'Where scoped, yes — software and product engineering covers web applications, dashboards and integrations. We will also tell you plainly when your own team or a specialist is the better builder.']
    ]
  },
  'media-entertainment': {
    slug: 'media-entertainment',
    lead: 'Media and entertainment brands live on attention and identity. We produce brand films, motion identity, event coverage and content systems that keep audiences watching between releases.',
    needs: [
      'Motion identity and title design that make content recognisable in seconds',
      'Event and performance coverage edited into assets that outlive the day',
      'Release and campaign visuals produced as a set, not one flyer at a time',
      'Social content systems that sustain channels between major releases'
    ],
    serviceSlugs: ['content-media-production', 'brand-strategy-identity', 'messaging-social-commerce'],
    faqs: [
      ['Can one production cover an event and our social channels?', 'Yes — that is how we plan it. A single shoot is directed to capture the hero film, short vertical cuts, stills and quotes, so one event feeds weeks of content instead of a single recap video.'],
      ['Do you handle artist or label branding?', 'Brand identity for media labels, studios and events is part of our strategy practice: positioning, logo systems, artwork direction and guidelines that hold across releases and merchandise.']
    ]
  },
  'logistics': {
    slug: 'logistics',
    lead: 'Logistics businesses win on reliability and visibility. We build the operational platforms, tracking experiences and corporate presence that show customers their freight is in competent hands.',
    needs: [
      'Operational dashboards for shipments, fleet, warehousing or dispatch visibility',
      'Customer-facing tracking and enquiry experiences that reduce “where is my load?” calls',
      'Corporate websites that present routes, services and credentials for contract bids',
      'Automation for status notifications, documentation and follow-up'
    ],
    serviceSlugs: ['software-product-engineering', 'web-ecommerce-development', 'business-growth-consulting'],
    faqs: [
      ['Can you integrate tracking with our existing systems?', 'Where your current tools expose an API or structured export, usually yes. We confirm each integration during scoping and design the customer experience around the data you can reliably provide — not data you wish you had.'],
      ['We run operations on spreadsheets. Where do we start?', 'With a workflow audit. We map how shipments, documents and customer updates move today, then scope the smallest system that removes the worst manual steps first, with later phases planned rather than improvised.']
    ]
  },
  'fashion-lifestyle': {
    slug: 'fashion-lifestyle',
    lead: 'Fashion and lifestyle labels sell a point of view. We create identity, campaign film and visuals, and online storefronts that hold that point of view consistently from lookbook to checkout.',
    needs: [
      'Identity and art direction that make collections recognisable at a glance',
      'Campaign photography direction, film and social content produced as sets',
      'E-commerce presentation that shows fit, fabric and price without friction',
      'Launch and drop pages built for concentrated campaign traffic'
    ],
    serviceSlugs: ['brand-strategy-identity', 'content-media-production', 'web-ecommerce-development'],
    faqs: [
      ['Can you produce a full campaign, not just design assets?', 'Yes. Creative direction, shoot planning, film, editing and design can sit under one production scope, so the campaign film, social cuts and store visuals share one look instead of three freelancers’ interpretations.'],
      ['We sell through DMs and WhatsApp. Is a store worth it for fashion?', 'For many labels, a focused store or drop page adds credibility, clear sizing and price information, and ordering that does not wait for replies — while WhatsApp remains the styling and support channel. We scope to your volume, not to a template.']
    ]
  }
};
