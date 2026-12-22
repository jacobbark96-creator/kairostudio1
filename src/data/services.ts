/**
 * Content definitions for the dedicated service landing pages.
 *
 * Each of the eight core services has its own page so it can rank for its own
 * primary keyword, rather than competing for everything on one generic
 * /services page. The copy here is national (United Kingdom) and descriptive,
 * and is rendered as static HTML by the server component
 * `src/components/ServicePageTemplate.tsx`.
 *
 * Keep the `path` values in sync with `app/sitemap.ts` (no trailing slash).
 */

export interface ServiceSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceLink {
  label: string;
  href: string;
}

export interface ServiceDefinition {
  /** Canonical path, no trailing slash. Must match sitemap.ts. */
  path: string;
  /** On-page H1 and the name used in structured data. */
  h1: string;
  /** Short intro paragraph shown under the H1. */
  intro: string;
  /** Used for the <meta name="description"> and Service schema. */
  metaDescription: string;
  /** Body sections rendered as H2 + paragraph copy. */
  sections: ServiceSection[];
  /** Bullet list of deliverables under "What's included". */
  inclusions: string[];
  inclusionsHeading?: string;
  faqs: ServiceFaq[];
  related: ServiceLink[];
  ctaHeading: string;
  ctaBody: string;
  /** Pre-filled message for the contact modal. */
  contactPrefill: string;
}

export const services: ServiceDefinition[] = [
  {
    path: '/web-design',
    h1: 'Website Design Services in the UK',
    intro:
      'We design modern, responsive websites that look professional on every screen and turn visitors into enquiries. Every design is built around your brand, your customers and your commercial goals.',
    metaDescription:
      'Professional website design services for UK businesses. Responsive, brand-led web design that turns visitors into customers. Get a free quote from Kairo Studio.',
    sections: [
      {
        heading: 'Web design built around your business',
        body: [
          'Good website design is about more than looking attractive. It should guide visitors towards the action you want them to take, whether that is making an enquiry, booking a call or buying a product. We start by understanding your business and your audience, then design a site that communicates clearly and builds trust.',
          'Every website we design is responsive, accessible and quick to load. That means it works just as well on a phone as it does on a desktop, and it meets the standards that Google and your visitors expect.',
        ],
      },
      {
        heading: 'A design process that keeps you involved',
        body: [
          'You will see the design before it is built. We share our thinking, gather your feedback and refine the layout and visuals until the site represents your brand properly. No jargon, no surprises and no work carried out behind closed doors.',
        ],
        bullets: [
          'Discovery to understand your brand, goals and competitors',
          'Wireframes and visual designs for your review before development',
          'Responsive layouts designed for mobile, tablet and desktop',
          'Accessible colour, typography and contrast choices',
          'Revisions included so the final result is right',
        ],
      },
      {
        heading: 'A website that is ready to grow',
        body: [
          'We design with the future in mind. Clear structure, reusable components and sensible page templates mean your site can be extended over time without a full redesign. If you plan to add SEO services or AI automation later, the foundations will already be in place.',
        ],
      },
    ],
    inclusions: [
      'Custom, brand-led design concepts',
      'Responsive layouts for all screen sizes',
      'Accessibility and performance best practice',
      'Clear calls to action on every page',
      'Revisions included',
      'Search-engine-friendly structure',
    ],
    faqs: [
      {
        question: 'How much does website design cost in the UK?',
        answer:
          'Cost depends on the number of pages, the complexity of the design and any custom features. We offer clear, fixed pricing and will give you a quote before any work begins. You can see our starting packages on the pricing page.',
      },
      {
        question: 'How long does a website design project take?',
        answer:
          'A typical brochure website takes a few weeks from kick-off to launch, depending on the number of pages and how quickly feedback is provided. We will confirm an estimated timeline with your quote.',
      },
      {
        question: 'Will my website work on mobile devices?',
        answer:
          'Yes. Every website we design is responsive as standard, so it adapts to mobiles, tablets and desktops. Mobile layouts are considered from the very first design, not added on afterwards.',
      },
    ],
    related: [
      { label: 'Website Development', href: '/website-development' },
      { label: 'Small Business Website Design', href: '/small-business-web-design' },
      { label: 'SEO Services', href: '/seo-services' },
    ],
    ctaHeading: 'Ready for a website that represents your business properly?',
    ctaBody:
      'Tell us about your project and we will recommend the right approach, with clear pricing and no obligation.',
    contactPrefill: 'I am interested in your website design services.',
  },
  {
    path: '/affordable-web-design',
    h1: 'Affordable Web Design for UK Businesses',
    intro:
      'Professional websites do not have to come with a professional price tag. We deliver high-quality, affordable web design for UK businesses that need a strong online presence without stretching their budget.',
    metaDescription:
      'Affordable web design for UK businesses. Get a professional, responsive website at a fair price with no hidden costs. Request a free quote from Kairo Studio.',
    sections: [
      {
        heading: 'Fair pricing without cutting corners',
        body: [
          'Affordable should not mean cheap and flimsy. We keep our prices sensible by working efficiently and using proven, well-supported technology, but the quality of the design and the attention to detail stays high. You get a website that looks professional and performs well.',
          'We are upfront about cost. You will know what is included before we start, so there are no unexpected invoices partway through the project.',
        ],
      },
      {
        heading: 'Ideal for small businesses and start-ups',
        body: [
          'If you are launching a new business or refreshing an outdated site, a cost-effective website is often the best place to start. We focus on the pages that matter most, make sure they are clear and persuasive, and create a foundation you can build on as you grow.',
        ],
        bullets: [
          'A clear, fixed price agreed in advance',
          'Focus on the pages that matter most to your customers',
          'Responsive, mobile-friendly design as standard',
          'A structure you can extend as your business grows',
          'No long, confusing contracts',
        ],
      },
      {
        heading: 'Value that lasts',
        body: [
          'An affordable website is only good value if it keeps working for you. Fast load times, sensible search engine structure and clear calls to action mean your site keeps attracting enquiries long after launch, which is where the real return comes from.',
        ],
      },
    ],
    inclusions: [
      'Fixed, transparent pricing agreed up front',
      'Professional, responsive design',
      'Essential pages for a small business',
      'Fast, mobile-friendly build',
      'Basic on-page search engine setup',
      'Support to get you live',
    ],
    faqs: [
      {
        question: 'How much does an affordable website cost?',
        answer:
          'Our entry-level packages start from a low monthly price, and one-off project pricing is available. The right option depends on the number of pages and features you need, so we will confirm an exact figure with your free quote.',
      },
      {
        question: 'Is an affordable website still good quality?',
        answer:
          'Yes. We reduce cost through efficient process and proven technology, not by lowering standards. Your site is designed and built to the same professional standards as any other project.',
      },
      {
        question: 'Are there any hidden costs?',
        answer:
          'No. We agree the scope and price before starting. Any optional extras, such as ongoing maintenance or SEO, are clearly priced separately so you can decide for yourself.',
      },
    ],
    related: [
      { label: 'Small Business Website Design', href: '/small-business-web-design' },
      { label: 'Website Design', href: '/web-design' },
      { label: 'Website Maintenance', href: '/website-maintenance' },
    ],
    ctaHeading: 'Get a professional website at a fair price',
    ctaBody:
      'Share a few details about your business and we will come back with clear, affordable options.',
    contactPrefill: 'I am interested in affordable web design.',
  },
  {
    path: '/small-business-web-design',
    h1: 'Small Business Website Design',
    intro:
      'Your website is often the first impression a customer has of your business. We design websites for small UK businesses that build trust, explain what you do clearly and make it easy for people to get in touch.',
    metaDescription:
      'Small business website design for UK companies. Build a professional online presence that wins trust and enquiries. Free quote from Kairo Studio.',
    sections: [
      {
        heading: 'Designed for how small businesses actually work',
        body: [
          'As a small business you need a website that is straightforward to manage and genuinely useful, not an over-engineered system you never have time to update. We focus on what matters: a clear message, proof that you are credible, and an easy way for customers to contact you.',
          'Whether you are a tradesperson, a professional services firm, a clinic or a local retailer, we design a site that speaks to your customers and reflects the quality of what you offer.',
        ],
      },
      {
        heading: 'Turn visitors into enquiries',
        body: [
          'Traffic alone does not grow a business; enquiries do. We place clear calls to action throughout your site, make your contact details easy to find and write copy that answers the questions customers are actually asking.',
        ],
        bullets: [
          'Clear messaging that explains what you do and who you help',
          'Visible contact details and enquiry forms',
          'Service or product pages structured for clarity',
          'Trust-building content such as about and credentials',
          'Mobile-first design, since most local searches happen on phones',
        ],
      },
      {
        heading: 'A foundation you can build on',
        body: [
          'When you are ready to invest more in growth, a well-structured small business website is the perfect base for SEO services, ongoing content or AI automation. Nothing you do now will need to be thrown away later.',
        ],
      },
    ],
    inclusions: [
      'Design tailored to your business and customers',
      'Clear calls to action and enquiry forms',
      'Key pages such as services, about and contact',
      'Mobile-first, responsive layouts',
      'Simple, search-friendly structure',
      'Guidance on managing your content',
    ],
    faqs: [
      {
        question: 'Do small businesses really need a website?',
        answer:
          'Yes. Most customers check online before contacting a business, and a professional website builds the trust that turns interest into an enquiry. Without one, you rely entirely on passing trade or referrals.',
      },
      {
        question: 'I am not technical. Can I still manage my own site?',
        answer:
          'Absolutely. We design with non-technical owners in mind and can show you how to make simple updates. If you would prefer, we can also handle updates and content changes for you.',
      },
      {
        question: 'Can you help if I already have a website?',
        answer:
          'Yes. We can redesign or improve an existing website to make it faster, clearer and easier to use, keeping anything that is already working well for you.',
      },
    ],
    related: [
      { label: 'Affordable Web Design', href: '/affordable-web-design' },
      { label: 'Website Design', href: '/web-design' },
      { label: 'Website Maintenance', href: '/website-maintenance' },
    ],
    ctaHeading: 'Build a website that wins you more customers',
    ctaBody:
      'Tell us about your small business and we will suggest the right website for your goals.',
    contactPrefill: 'I am interested in small business website design.',
  },
  {
    path: '/ecommerce-web-design',
    h1: 'Ecommerce Website Development',
    intro:
      'We build online stores that are easy to browse, straightforward to buy from and simple for you to manage. From small product ranges to growing catalogues, we design ecommerce websites that sell.',
    metaDescription:
      'Ecommerce website development for UK businesses. Fast, secure online stores designed to convert visitors into sales. Free quote from Kairo Studio.',
    sections: [
      {
        heading: 'Online stores built to convert',
        body: [
          'In ecommerce, small details make a big difference to sales. Clear product pages, sensible categories, obvious pricing and a friction-free checkout all help customers complete their purchase. We design and develop your store with conversion in mind at every step.',
          'Speed matters for ecommerce too. Slow stores lose shoppers and rank poorly, so we build with performance as a priority from the start.',
        ],
      },
      {
        heading: 'Everything you need to sell online',
        body: [
          'We can build stores with secure payment processing, product and inventory management, and delivery options that suit how you actually operate. Whether you are selling physical goods, digital products or services, the store is shaped around your business.',
        ],
        bullets: [
          'Product, category and checkout page design',
          'Secure, well-known payment providers',
          'Mobile-optimised shopping and checkout',
          'Search and filtering for larger catalogues',
          'Clear delivery and returns information',
          'A structure ready for ongoing SEO',
        ],
      },
      {
        heading: 'Grow beyond launch',
        body: [
          'An online store is never truly finished. We build a foundation you can extend with new products, promotions, SEO services and AI automation, so your store can keep scaling as demand grows.',
        ],
      },
    ],
    inclusions: [
      'Ecommerce design tailored to your products',
      'Secure payment and checkout setup',
      'Product and category templates',
      'Mobile-optimised shopping experience',
      'Performance and speed best practice',
      'Structure ready for SEO and analytics',
    ],
    faqs: [
      {
        question: 'Which platform will my online store be built on?',
        answer:
          'We recommend a platform based on your product range, budget and how you like to work. We will explain the options and the trade-offs before any development begins.',
      },
      {
        question: 'Can the store handle lots of products?',
        answer:
          'Yes. We build stores that range from a handful of products to much larger catalogues, with search, filtering and clear categories to help customers find what they need.',
      },
      {
        question: 'Is ecommerce SEO different from normal SEO?',
        answer:
          'The fundamentals are the same, but product and category pages need extra attention to structure, duplicates and rich results. Our SEO services cover these ecommerce specifics.',
      },
    ],
    related: [
      { label: 'Website Development', href: '/website-development' },
      { label: 'SEO Services', href: '/seo-services' },
      { label: 'Website Maintenance', href: '/website-maintenance' },
    ],
    ctaHeading: 'Ready to start selling online?',
    ctaBody:
      'Tell us what you plan to sell and we will recommend the right ecommerce approach for your business.',
    contactPrefill: 'I am interested in ecommerce website development.',
  },
  {
    path: '/website-development',
    h1: 'Website Development Services',
    intro:
      'Beyond design, we build fast, reliable websites and web applications. From brochure sites to custom platforms, our development work is clean, secure and built to perform.',
    metaDescription:
      'Website development services for UK businesses. Fast, secure, custom-built websites and web applications. Get a free quote from Kairo Studio.',
    sections: [
      {
        heading: 'Development that stands up to real use',
        body: [
          'A website is only as good as the code behind it. We build with modern, well-supported technology and write maintainable code that loads quickly, handles real traffic and is easy to extend. That means fewer problems today and lower costs tomorrow.',
          'Every build is tested across devices and browsers so your visitors get a consistent, reliable experience wherever they are.',
        ],
      },
      {
        heading: 'Custom development and integrations',
        body: [
          'Sometimes an off-the-shelf solution is not enough. We develop custom features and connect the tools your business already relies on, such as booking systems, CRMs and payment providers, so everything works together.',
        ],
        bullets: [
          'Responsive, cross-browser development',
          'Fast, performance-focused builds',
          'Integrations with the tools you already use',
          'Secure forms and data handling',
          'Clean, maintainable, standards-based code',
          'Scalable structure ready to grow',
        ],
      },
      {
        heading: 'Built to be found and to perform',
        body: [
          'We develop with technical SEO and Core Web Vitals in mind, using sensible structure, clean markup and optimised images. The result is a website that both loads quickly for visitors and gives search engines a clear picture of your content.',
        ],
      },
    ],
    inclusions: [
      'Custom website and web application development',
      'Responsive, cross-browser builds',
      'Third-party integrations and APIs',
      'Performance and Core Web Vitals focus',
      'Secure, standards-based code',
      'Testing before launch',
    ],
    faqs: [
      {
        question: 'Do you build custom websites or use templates?',
        answer:
          'Both. Where a proven platform or theme fits your needs, we use it to save you time and money. When you need something bespoke, we develop it custom. We will recommend whichever gives you the best result.',
      },
      {
        question: 'Can you integrate my existing business software?',
        answer:
          'In most cases, yes. We regularly connect websites to booking systems, CRMs and payment providers, so long as the tool offers a way to integrate.',
      },
      {
        question: 'Will my website be fast?',
        answer:
          'Performance is a priority in everything we build. We optimise code, images and assets so your site loads quickly, which helps both your visitors and your search rankings.',
      },
    ],
    related: [
      { label: 'Website Design', href: '/web-design' },
      { label: 'Ecommerce Website Development', href: '/ecommerce-web-design' },
      { label: 'Website Maintenance', href: '/website-maintenance' },
    ],
    ctaHeading: 'Let’s build something reliable',
    ctaBody:
      'Share your requirements and we will recommend the right development approach with clear pricing.',
    contactPrefill: 'I am interested in website development services.',
  },
  {
    path: '/seo-services',
    h1: 'SEO Services for UK Businesses',
    intro:
      'We help businesses across the UK rank higher on Google and attract the kind of visitors who are ready to buy. Our search engine optimisation work is honest, sustainable and focused on results that matter.',
    metaDescription:
      'SEO services for UK businesses. Improve your rankings, attract qualified traffic and grow with sustainable search engine optimisation from Kairo Studio.',
    sections: [
      {
        heading: 'Search engine optimisation done properly',
        body: [
          'SEO is not about tricks or shortcuts. It is about making your website the clearest, most useful answer to what your customers are searching for. We combine technical fixes, on-page optimisation and content strategy to improve your visibility over time.',
          'We focus on the searches that actually bring you business, rather than chasing rankings for terms that will never convert.',
        ],
      },
      {
        heading: 'What our SEO work covers',
        body: [
          'Every campaign is tailored to your site and market, but the core areas are consistent. We make sure search engines can crawl and understand your site, optimise the pages you already have, and identify opportunities to reach new customers.',
        ],
        bullets: [
          'Technical SEO, including crawlability and indexing',
          'On-page optimisation of titles, headings and content',
          'Keyword research focused on commercial intent',
          'Local and national visibility where relevant',
          'Internal linking and site structure',
          'Clear reporting so you can see progress',
        ],
      },
      {
        heading: 'Sustainable growth, not quick fixes',
        body: [
          'SEO takes time, and anyone promising instant results should be treated with caution. We build authority steadily through genuinely useful content and sound technical work, so the gains you make hold their value rather than disappearing at the next Google update.',
        ],
      },
    ],
    inclusions: [
      'Technical SEO audit and fixes',
      'On-page optimisation',
      'Keyword and competitor research',
      'Content recommendations and structure',
      'Internal linking strategy',
      'Progress reporting',
    ],
    faqs: [
      {
        question: 'How long does SEO take to work?',
        answer:
          'SEO is a long-term investment. Early technical improvements can take effect within weeks, but meaningful ranking and traffic gains usually build over several months as your site earns trust.',
      },
      {
        question: 'Do you guarantee number one rankings?',
        answer:
          'No reputable agency can guarantee specific rankings, because no one controls Google. What we can do is apply proven, ethical SEO practices and report transparently on the progress we make.',
      },
      {
        question: 'Do you offer SEO for local businesses?',
        answer:
          'Yes. Where local visibility matters, we optimise your site and profile so you appear for the searches your nearby customers are making.',
      },
    ],
    related: [
      { label: 'Website Design', href: '/web-design' },
      { label: 'Website Development', href: '/website-development' },
      { label: 'AI Automation', href: '/ai-automation' },
    ],
    ctaHeading: 'Get found by more of the right customers',
    ctaBody:
      'Tell us about your website and goals and we will outline a sensible, honest SEO approach.',
    contactPrefill: 'I am interested in your SEO services.',
  },
  {
    path: '/ai-automation',
    h1: 'AI Automation for Business',
    intro:
      'We help UK businesses save time and improve customer service with practical AI automation. From enquiry handling to internal workflows, we put AI to work on the tasks that slow you down.',
    metaDescription:
      'AI automation for UK businesses. Streamline enquiries, customer service and internal workflows with practical automation from Kairo Studio.',
    sections: [
      {
        heading: 'Practical AI, not hype',
        body: [
          'AI is most valuable when it quietly removes repetitive work. We look at how your business actually operates, find the tasks that consume the most time, and apply automation where it genuinely helps, whether that is responding to enquiries, drafting content or routing information to the right place.',
          'We keep things understandable. You will always know what the automation does, where it fits in your workflow and how to switch it off if you no longer need it.',
        ],
      },
      {
        heading: 'Where automation helps most',
        body: [
          'The best starting points are usually the repetitive, high-volume tasks that eat into your day. We can automate enquiry responses, qualify leads, summarise information and connect the tools you already use so fewer things fall through the gaps.',
        ],
        bullets: [
          'Automated responses to common customer enquiries',
          'Lead qualification and routing',
          'Connecting existing tools and systems together',
          'Summarising and organising information',
          'Chat and assistive tools for your website',
          'Workflows tailored to how your team works',
        ],
      },
      {
        heading: 'Built responsibly',
        body: [
          'We design automation with care around accuracy, privacy and your brand voice. Where a task needs a human decision, we make sure a person stays in the loop. The aim is to support your team, not to replace the judgement that makes your business what it is.',
        ],
      },
    ],
    inclusions: [
      'Automation opportunities review',
      'Enquiry and customer service automation',
      'Tool and system integrations',
      'Website chat and assistive tools',
      'Workflows tailored to your processes',
      'Guidance on responsible use',
    ],
    faqs: [
      {
        question: 'Is AI automation suitable for small businesses?',
        answer:
          'Yes. Small teams often benefit most, because automation frees up the hours that are hardest to spare. We can start with one clearly defined task and expand from there.',
      },
      {
        question: 'Will automation replace my staff?',
        answer:
          'Our aim is to remove repetitive work so your team can focus on higher-value tasks, not to replace people. Final decisions stay with the people who know your business best.',
      },
      {
        question: 'Do I need technical knowledge to use it?',
        answer:
          'No. We build and configure the automation for you and make sure it is simple to use day to day. We will also explain clearly what it does and how to manage it.',
      },
    ],
    related: [
      { label: 'SEO Services', href: '/seo-services' },
      { label: 'Website Development', href: '/website-development' },
      { label: 'Website Maintenance', href: '/website-maintenance' },
    ],
    ctaHeading: 'Put AI to work on the tasks that slow you down',
    ctaBody:
      'Tell us where your time goes and we will suggest practical automation that saves it.',
    contactPrefill: 'I am interested in AI automation.',
  },
  {
    path: '/website-maintenance',
    h1: 'Website Maintenance & Support',
    intro:
      'A website needs looking after to stay fast, secure and up to date. We provide ongoing website maintenance and support for UK businesses, so your site keeps performing without you having to worry about it.',
    metaDescription:
      'Website maintenance and support for UK businesses. Keep your site secure, updated and fast with reliable ongoing care from Kairo Studio.',
    sections: [
      {
        heading: 'Why ongoing maintenance matters',
        body: [
          'Websites are not static. Software needs updating, content needs refreshing and security needs attention. Without maintenance, a site slowly becomes slower, less secure and less effective. Regular care keeps it running smoothly and protects your investment.',
          'Maintenance is also about peace of mind. Knowing that someone is watching for problems means you can focus on running your business.',
        ],
      },
      {
        heading: 'What our maintenance covers',
        body: [
          'Our maintenance plans are designed to keep your website healthy and dependable. We handle the technical housekeeping and can also carry out small content updates, so your site always reflects your business accurately.',
        ],
        bullets: [
          'Software and security updates',
          'Regular backups',
          'Uptime and performance monitoring',
          'Security checks',
          'Small content and image updates',
          'A clear point of contact for support',
        ],
      },
      {
        heading: 'Support you can rely on',
        body: [
          'When something needs fixing, you want a quick and straightforward response. Our maintenance plans include access to support, so issues are dealt with promptly and your website stays online and effective.',
        ],
      },
    ],
    inclusions: [
      'Software and security updates',
      'Regular backups',
      'Performance and uptime monitoring',
      'Security monitoring',
      'Content and image updates',
      'Responsive ongoing support',
    ],
    faqs: [
      {
        question: 'Do I need a maintenance plan?',
        answer:
          'If your website is important to your business, ongoing maintenance is strongly recommended. It keeps your site secure, fast and up to date, and avoids costly problems that build up over time.',
      },
      {
        question: 'What happens if my website goes down?',
        answer:
          'Monitoring alerts us to problems, often before you notice them. If something goes wrong, we investigate and resolve it as quickly as possible, keeping you informed along the way.',
      },
      {
        question: 'Can you update content for me?',
        answer:
          'Yes. Our plans can include small content and image updates, so you can send us changes and we will apply them for you rather than you needing to learn a content management system.',
      },
    ],
    related: [
      { label: 'Website Development', href: '/website-development' },
      { label: 'SEO Services', href: '/seo-services' },
      { label: 'Website Design', href: '/web-design' },
    ],
    ctaHeading: 'Keep your website in safe hands',
    ctaBody:
      'Tell us about your website and we will recommend a maintenance plan that suits your needs.',
    contactPrefill: 'I am interested in website maintenance and support.',
  },
];

/** Look up a single service definition by its canonical path. */
export function getService(path: string): ServiceDefinition {
  const service = services.find((item) => item.path === path);
  if (!service) {
    throw new Error(`Service definition not found for path: ${path}`);
  }
  return service;
}
