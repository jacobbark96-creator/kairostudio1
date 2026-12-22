// Inserts the 10 proposed SEO blog articles as DRAFTS.
//
// IMPORTANT:
//  - Posts are inserted with `published: false`, so they will NOT appear on the
//    site or in the sitemap until you review them and flip PUBLISH to true.
//  - After inserting (and publishing), you must REBUILD and REDEPLOY the site.
//    generateStaticParams() and sitemap.ts only pick up published posts at build
//    time, so new/updated posts do not appear until the next build.
//  - Requires NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, e.g.
//    run with: node --env-file=.env insert_10_seo_articles.cjs
//
// Content is original, written in British English, and internally links to the
// relevant service landing pages with descriptive anchor text.

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Set to true only after you have reviewed the drafts.
const PUBLISH = false;

const posts = [
  {
    title: 'How Much Does a Website Cost in the UK? A 2026 Guide',
    slug: 'how-much-does-a-website-cost-uk-2026',
    excerpt:
      'Website costs vary enormously depending on what you need. Here is a plain-English breakdown of what drives the price, and how to budget sensibly.',
    content: `## Why website prices vary so much

Ask ten agencies what a website costs and you will get ten very different answers. That is not because anyone is being evasive; it is because "a website" can mean anything from a single page to a complex online store with thousands of products.

Understanding what drives the cost is the best way to budget sensibly and to compare quotes fairly.

### The main cost drivers

*   **The number of pages.** A five-page brochure site takes far less time than a twenty-page site with detailed service pages.
*   **Design complexity.** A straight-forward, professional layout costs less than a fully bespoke design with custom illustrations and animations.
*   **Functionality.** Contact forms, booking systems, customer accounts and payment processing all add development time.
*   **Content.** If you can supply your own text and images, you save money. If the agency needs to write and source everything, that takes time.
*   **Ongoing costs.** Hosting, domain names, maintenance and updates are usually separate from the initial build.

### Types of website and what to expect

A single-page "brochure" site sits at the affordable end. A typical small business website with half a dozen pages sits in the middle. A full ecommerce store with hundreds of products sits at the top, because of the complexity of product management, checkout and security.

Rather than guessing, the honest answer is that you should get a fixed quote based on your actual requirements. Our [affordable web design](/affordable-web-design) packages are designed for businesses that need a strong presence without a large upfront cost, while a fully bespoke build is better suited to more complex projects.

### One-off builds versus monthly plans

Some businesses prefer to pay a one-off fee and own the site outright. Others prefer a monthly plan that spreads the cost and includes hosting, support and updates. Neither is universally better, but monthly plans often suit smaller businesses because the ongoing costs are predictable and support is included.

### How to budget

Decide first what the website needs to do. If it simply needs to explain your services and capture enquiries, that is a straightforward project. If it needs to sell products, handle bookings or integrate with software you already use, budget more.

You can see indicative packages on our [pricing page](/pricing), and we are always happy to give you a fixed quote for your specific situation.

### Questions to ask before you buy

*   Is the price fixed, or could it change partway through?
*   What exactly is included, and what costs extra?
*   Who owns the website when it is finished?
*   What are the ongoing costs for hosting and maintenance?
*   What happens if something breaks after launch?

At Kairo Studio we agree the scope and price before any work starts, and we are transparent about what is included. See [our website design services](/web-design) for more detail.`,
    image_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2940&auto=format&fit=crop',
    reading_time: '5 min read',
  },
  {
    title: 'Web Design vs Web Development: What Is the Difference?',
    slug: 'web-design-vs-web-development',
    excerpt:
      'The two are often used interchangeably, but they describe different jobs. Here is what each involves and why it matters when you are hiring.',
    content: `## Two disciplines, one website

"Web design" and "web development" are frequently used as if they mean the same thing. They do not, and understanding the difference helps you ask the right questions and hire the right people.

### What web design covers

Design is about how the website looks and feels, and how easy it is to use. A designer decides the layout, the typography, the colour palette, the spacing and the visual hierarchy. Crucially, they also decide how a visitor moves through the site towards the action you want them to take.

Good design is not decoration. It is the difference between a visitor understanding what you offer in five seconds and a visitor leaving confused.

### What web development covers

Development is about making the design real. A developer writes the code that turns a design into a working website: the HTML, CSS and JavaScript, the integrations with other systems, the security, the forms and the performance.

A designer might produce a beautiful layout; the developer makes sure it loads quickly, works on a phone, handles real traffic and does not break when something unexpected happens.

### Why the distinction matters

If you hire only a designer, you get a file, not a website. If you hire only a developer, you might get a technically sound site that is awkward to use. The best results come when design and development work together from the start.

That is why we treat them as one process. Our [website design](/web-design) work and our [website development](/website-development) work are handled by the same team, so nothing is lost in translation between the two.

### Where they overlap

On modern projects the line is deliberately blurry. Designers think about performance and accessibility, and developers have a strong say in the user experience. Front-end developers in particular sit right on the boundary, implementing design in code.

### What this means when you are buying

When you ask for a quote, make clear whether you need design, development or both. A redesign of an existing site is mostly design work. Building a new online store with payments and accounts is mostly development work. Most projects are a blend of both.

If you are unsure which you need, tell us what you are trying to achieve and we will tell you honestly what the project actually requires.`,
    image_url: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2000&auto=format&fit=crop',
    reading_time: '4 min read',
  },
  {
    title: 'How to Choose a Web Design Agency in the UK',
    slug: 'how-to-choose-web-design-agency-uk',
    excerpt:
      'Choosing the right agency is the difference between a website that works and one that gathers dust. Here is what to look for and what to avoid.',
    content: `## More than a nice portfolio

A polished portfolio tells you an agency can make things look good. It does not tell you whether they will understand your business, deliver on time, or still be helpful a year after launch.

Here is how to look past the surface.

### 1. Do they ask questions first?

A good agency will want to understand your business, your customers and your goals before talking about designs. If the conversation jumps straight to colours and layouts, be cautious. The best websites are built around a clear purpose.

### 2. Can they explain things in plain English?

You should not need a technical dictionary to have a conversation with your agency. If you do not understand what you are being told, ask. A good partner will welcome the question rather than hide behind jargon.

### 3. Do they show real results?

Ask to see work that is similar to your project, and ask what happened as a result. A well-designed site that led to more enquiries is far more meaningful than a gallery of pretty screenshots.

### 4. What is the ongoing relationship?

Websites need care after launch. Ask what happens then. Is there a maintenance plan? How quickly are problems fixed? Who do you contact? Our [website maintenance](/website-maintenance) service exists precisely because launch day is the beginning, not the end.

### 5. Are the terms clear?

You should know the price before work begins, who owns the finished website, and what happens if the project changes. Avoid anything vague about ownership or cost.

### 6. Do they specialise appropriately?

An agency that focuses on small business websites will serve a small business better than one that mostly builds enterprise software. Match the agency to your scale and needs.

### Red flags to watch for

*   Vague pricing that never becomes a firm quote.
*   Promises of guaranteed number one Google rankings.
*   No clear answer about who owns the website.
*   Poor communication before you have even paid.

### A simple test

Ask any shortlisted agency how they would approach your project and what they would focus on first. The quality of that answer tells you more than any portfolio.

If you would like a straight answer rather than a sales pitch, [get in touch](/contact) and tell us what you need. We will tell you honestly whether we are the right fit.`,
    image_url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2940&auto=format&fit=crop',
    reading_time: '5 min read',
  },
  {
    title: '10 Signs Your Small Business Website Needs a Redesign',
    slug: 'signs-small-business-website-needs-redesign',
    excerpt:
      'Websites age quietly. By the time it is obvious your site is holding you back, you have probably been losing enquiries for a while. Here are the warning signs.',
    content: `## A website is never finished

Your website is the hardest-working member of your team. It is on duty twenty-four hours a day, meeting new customers before you do. If it is outdated, slow or confusing, it is quietly costing you business.

Here are ten signs it is time for a redesign.

### 1. It is slow to load

If your site takes more than a few seconds to appear, many visitors will have left before they see anything. Speed affects both patience and search rankings.

### 2. It does not work well on mobile

Most people will visit your site on a phone. If you have to pinch and zoom to read it, the design has failed.

### 3. It looks dated

Design trends move on, and an old-looking site signals an old-fashioned business, even if that is not the case.

### 4. It is hard to update

If changing a phone number requires a developer and three days, you will not bother. That means your site slowly fills with out-of-date information.

### 5. Visitors cannot tell what you do

Confusing messaging is a common problem. A visitor should understand what you offer and who you serve within seconds.

### 6. There is no clear call to action

If a visitor wants to contact you, is it obvious how? A website without clear calls to action is a missed opportunity every single day.

### 7. Enquiries have dropped

Traffic might be steady while enquiries fall. That usually points to a design or messaging problem rather than a visibility problem.

### 8. It does not appear in search results

If you are invisible on Google, your site may have technical problems holding it back. Our [SEO services](/seo-services) can identify and fix them.

### 9. It is hard to maintain and update as you grow

A site built for a five-page brochure will strain if your business now needs booking, ecommerce or customer accounts.

### 10. You avoid sending people to it

This is the clearest sign of all. If you hesitate to put your web address on a business card, you already know the answer.

### What to do next

Start with a clear picture of what the new site needs to achieve. For most small businesses that means explaining services clearly, building trust and making it easy to get in touch. Our [small business website design](/small-business-web-design) service is built around exactly those goals.

A redesign does not have to be a huge project. Sometimes a focused refresh has a bigger impact than a full rebuild.`,
    image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2940&auto=format&fit=crop',
    reading_time: '5 min read',
  },
  {
    title: 'A Beginner\'s Guide to SEO for UK Small Businesses',
    slug: 'beginner-guide-seo-uk-small-businesses',
    excerpt:
      'Search engine optimisation does not have to be mysterious. This plain-English guide explains the fundamentals any UK small business can act on.',
    content: `## What SEO actually is

Search engine optimisation, or SEO, is the work of helping your website appear when people search for what you offer. It is not about tricks. It is about being the clearest, most useful answer to a question someone is typing into Google.

This guide covers the fundamentals.

### 1. Start with the right keywords

Think about what your customers actually type. Not industry jargon, but the everyday phrases someone would use when looking for help. A plumber's customer searches for "emergency plumber near me", not "domestic plumbing solutions".

### 2. Get the technical foundation right

Search engines need to be able to read your site. That means:

*   Every page should have a unique title and description.
*   Pages should load quickly.
*   The site should work well on mobile.
*   There should be a sitemap to help search engines find your pages.

These fundamentals are not glamorous, but without them nothing else works properly.

### 3. Write content that answers questions

Each page should focus on one topic and answer the questions a real customer would have. A service page should explain what you do, who it is for and what happens next. A helpful FAQ can answer the objections people have before they get in touch.

### 4. Build trust

Google rewards websites that demonstrate genuine expertise and trustworthiness. Clear contact details, real testimonials, case studies and accurate information all help.

### 5. Earn links naturally

When other reputable websites link to you, that is a signal of trust. You earn links by producing genuinely useful content and by being a business worth mentioning.

### 6. Be patient

SEO is a long game. Meaningful results usually build up over months, not days. Anyone promising instant first-page rankings is either misunderstanding how it works or trying to sell you something.

### What to do first

If you only do one thing, make sure your existing pages are clear, fast and well written. That single improvement often does more than any clever technique.

Our [SEO services](/seo-services) cover the technical, on-page and content work in full. If you would like to understand where to start, we are happy to explain the priorities for your specific site.`,
    image_url: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?q=80&w=2940&auto=format&fit=crop',
    reading_time: '5 min read',
  },
  {
    title: 'How Much Do You Need to Spend on SEO to See Results?',
    slug: 'how-much-to-spend-on-seo',
    excerpt:
      'SEO budgets range from a few hundred pounds a month to many thousands. Here is how to think about what is right for your business.',
    content: `## There is no single correct number

The honest answer to "how much should I spend on SEO?" is that it depends on your market, your website and your goals. A local tradesperson competing in one town has a very different challenge from a national retailer fighting for competitive keywords.

Rather than chasing a figure, it helps to understand what actually drives the cost.

### What drives SEO cost

*   **Competition.** The more businesses fighting for the same keywords, the more work is required.
*   **The starting point.** A clean, fast website needs less technical fixing than one with years of accumulated problems.
*   **The scope.** Technical fixes, content creation and link building are all separate workstreams.
*   **Ongoing effort.** SEO is continuous. One-off bursts rarely achieve lasting results.

### What you should expect for your money

At a minimum, a reputable SEO service should:

*   Audit your website and explain what they found.
*   Fix technical problems that stop search engines understanding your site.
*   Optimise your existing pages.
*   Recommend or produce content that targets real customer searches.
*   Report clearly on what changed and what it achieved.

If a proposal does not include these basics, it is not really SEO.

### The trap of cheap SEO

Very cheap SEO usually means automated link building or thin, duplicated content. This can actively harm your site. Google is good at spotting shortcuts, and recovering from a penalty costs far more than doing it properly in the first place.

### A sensible approach

Start by fixing the fundamentals, then build from there. Technical issues and clear, useful content consistently deliver the best return. Link building and more competitive content come later, once the foundation is solid.

You can explore the scope of our work on our [SEO services](/seo-services) page, which covers technical fixes, on-page optimisation and content strategy.

### Measuring the return

Judge SEO by enquiries and sales, not just rankings. A page that ranks well but never brings you customers is not doing its job. Track how many leads your organic traffic produces, and compare that with what you spend.

If you would like an honest view of what is achievable for your business, we are happy to talk it through without the hard sell.`,
    image_url: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=2940&auto=format&fit=crop',
    reading_time: '5 min read',
  },
  {
    title: 'Ecommerce SEO: How to Get Your Online Store Found',
    slug: 'ecommerce-seo-get-your-store-found',
    excerpt:
      'Online stores face SEO challenges that ordinary websites do not. Here is how to help your products get discovered by the right shoppers.',
    content: `## Why ecommerce SEO is different

A blog or brochure site has a handful of pages. An online store might have hundreds or thousands, many of them looking very similar. That creates SEO challenges that need specific solutions.

### 1. Deal with duplicate and thin content

Product variations — the same item in five colours — can create near-identical pages that compete with each other. Use sensible canonical tags and avoid publishing pages with almost no unique content.

### 2. Write unique, useful product descriptions

Copying the manufacturer's description onto every site selling the same product does nothing to differentiate you. Write descriptions that answer the customer's real questions: size, materials, who it suits, and how to use it.

### 3. Optimise category pages

Category pages often rank better than individual product pages, because shoppers search for broad terms. Make sure each category has a clear heading and helpful introductory text, not just a grid of products.

### 4. Get the technical details right

*   Fast loading, especially on mobile.
*   A clean, crawlable structure.
*   Structured data for products so search engines can show price and availability.
*   A sitemap that includes your products and categories.

### 5. Handle out-of-stock products carefully

Deleting a page that has earned links and rankings throws that value away. Where possible, keep the page and explain the product's status rather than removing it.

### 6. Build links to the right pages

Links to your homepage help, but links to specific products and categories help more. Product reviews, press mentions and partnerships naturally generate these.

### 7. Make the store itself fast and pleasant to use

SEO does not end with rankings. If shoppers find you and then struggle to buy, you lose them anyway. Cart abandonment and slow checkout are conversion problems, not ranking problems, but they are just as costly.

Our [ecommerce website development](/ecommerce-web-design) service builds stores with speed, structure and conversion in mind from the start, and our [SEO services](/seo-services) cover the ongoing optimisation.

### The long view

Ecommerce SEO rewards consistency. New products, refreshed descriptions and steady improvements to your structure all compound over time. Stores that treat SEO as a one-off project tend to plateau, while those that keep improving steadily climb.`,
    image_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2940&auto=format&fit=crop',
    reading_time: '5 min read',
  },
  {
    title: 'Website Maintenance Checklist: What to Do Every Month',
    slug: 'website-maintenance-checklist',
    excerpt:
      'A little regular care prevents big problems later. Here is a practical monthly checklist to keep your website secure, fast and up to date.',
    content: `## Why maintenance matters

Websites are not finished objects. Software needs updating, security threats evolve and content goes stale. A site that is ignored gradually becomes slower, less secure and less effective.

The good news is that regular, modest attention prevents most problems. Here is a practical monthly routine.

### Every month: the essentials

**1. Apply updates**

Keep your platform, plugins and dependencies up to date. Updates contain security fixes and bug patches. Out-of-date software is the single most common way websites get compromised.

**2. Take and verify a backup**

A backup is only useful if it works. Periodically confirm you can actually restore from it. A backup you have never tested is a hope, not a plan.

**3. Check for broken links**

Links rot as other websites change. Broken links frustrate visitors and waste the value of your internal linking.

**4. Review your forms**

Send a test enquiry through every form on your site. It is surprisingly common to discover a contact form has been silently broken for months.

**5. Check site speed**

If your site has got slower, images or scripts are usually to blame. Keep an eye on it rather than waiting for visitors to complain.

**6. Look at security alerts**

Check any monitoring or alerts. Deal with anything unusual quickly rather than hoping it resolves itself.

### Less often, but still important

*   Review and refresh out-of-date content.
*   Check that your contact details are still correct.
*   Update your software stack annually.
*   Review analytics to spot pages that are underperforming.

### What happens if you skip maintenance

A neglected site tends to fail in a predictable order. First it slows down as plugins and content accumulate. Then it becomes vulnerable as updates are missed. Eventually something breaks at the worst possible moment, often when you are busiest.

### Do it yourself or outsource it

You can absolutely handle the basics yourself. But if you would rather not think about it, a maintenance plan takes the whole list off your plate. Our [website maintenance](/website-maintenance) service covers updates, backups, monitoring and small content changes, so your site quietly looks after itself.

Whatever you choose, the important thing is that someone is watching. An unmaintained website is a risk, not a saving.`,
    image_url: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=2940&auto=format&fit=crop',
    reading_time: '5 min read',
  },
  {
    title: 'AI Automation for Small Businesses: Practical First Steps',
    slug: 'ai-automation-small-business-first-steps',
    excerpt:
      'AI is most useful when it quietly removes repetitive work. Here are practical ways small businesses can start without a big investment.',
    content: `## Start with the boring tasks

Forget the hype for a moment. The most valuable use of AI in a small business is unglamorous: taking over the repetitive tasks that consume time without adding value.

You do not need a large budget or a technical background to benefit. You need to identify the tasks that eat into your day.

### Where small businesses get the most value

**1. Answering common enquiries**

Most enquiries are variations on a handful of questions: what do you charge, what areas do you cover, are you available. An automated first response that answers these frees you to focus on the ones that need a human.

**2. Qualifying and routing leads**

Not every enquiry deserves the same urgency. Simple automation can gather key details up front and route serious enquiries straight to you.

**3. Summarising and organising information**

If you spend time turning notes, emails or forms into something tidy, that is a natural candidate for automation.

**4. Connecting the tools you already use**

Much of the wasted time in a small business comes from information living in separate systems. Automation can move data between them so nothing falls through the gaps.

### A sensible way to start

Pick one task. Choose something repetitive, clearly defined and low risk. Automate that, see how it performs, then expand.

Trying to automate everything at once is the most common reason projects fail.

### Keep a human in the loop

Automation should support your judgement, not replace it. For anything sensitive, or where a mistake would be costly, keep a person reviewing the output. The goal is to remove drudgery, not to remove the care that makes your business good.

### What it costs

The cost varies hugely with complexity. A simple automated reply is inexpensive. A multi-step workflow connecting several systems takes more work. Starting small keeps the investment modest while you learn what delivers value.

Our [AI automation](/ai-automation) service begins with a review of where your time actually goes, then applies automation where it genuinely helps — not everywhere it technically could.

### The bottom line

The right question is not "should we use AI?" but "which task should we automate first?" Answer that honestly and you will find the value quickly.`,
    image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2940&auto=format&fit=crop',
    reading_time: '5 min read',
  },
  {
    title: 'Core Web Vitals Explained: How to Make Your Site Faster',
    slug: 'core-web-vitals-explained',
    excerpt:
      'Core Web Vitals measure how your site feels to real visitors. Here is what they are, why they matter, and how to improve them.',
    content: `## What are Core Web Vitals?

Core Web Vitals are a set of measurements that describe how a page feels to use. They focus on loading, responsiveness and visual stability — the things visitors notice most, even if they could not name them.

Google uses them as part of how it evaluates pages, which is why they are worth understanding.

### The three metrics

**Largest Contentful Paint (LCP)** measures loading. It looks at how long it takes for the main content of a page to appear. A good score is around two and a half seconds or less.

**Interaction to Next Paint (INP)** measures responsiveness. It records how quickly a page reacts when someone taps or clicks. Slow reactions feel broken, even if everything eventually works.

**Cumulative Layout Shift (CLS)** measures visual stability. It tracks how much the page jumps around as it loads. Elements that shift under your finger, such as a button moving just as you tap it, are the classic symptom.

### Why they matter for your business

There are two reasons to care. First, search engines use these signals as part of ranking, so a fast, stable site has an advantage. Second, and more importantly, real visitors are impatient. A slow or jumpy site loses people before they ever consider buying.

### How to improve them

**Speed up loading**

*   Compress and optimise images, and use modern formats.
*   Load images below the fold only when they are needed.
*   Reduce the amount of JavaScript that has to run before the page appears.
*   Use fast hosting and a content delivery network.

**Improve responsiveness**

*   Keep heavy processing out of the main thread.
*   Avoid unnecessary scripts that block interaction.

**Reduce layout shift**

*   Always set width and height on images so the browser reserves space for them.
*   Reserve space for adverts, embeds and anything that loads late.
*   Avoid injecting content above something the user is already reading.

### How to check your scores

Google's PageSpeed Insights and Search Console both report Core Web Vitals for real users. Start by checking your most important pages, usually the homepage and your key service pages.

### Getting help

Some of these fixes are simple. Others need development work. If your site scores poorly and you would rather not tackle it yourself, our [website development](/website-development) service builds with performance as a priority from the start, and we can audit and improve an existing site too.

Faster sites are not just a technical nicety. They are better for your visitors, your rankings and your bottom line.`,
    image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2940&auto=format&fit=crop',
    reading_time: '5 min read',
  },
];

async function insertPosts() {
  console.log(`Inserting ${posts.length} SEO blog posts as ${PUBLISH ? 'PUBLISHED' : 'DRAFTS'}...`);
  for (const post of posts) {
    const { error } = await supabase
      .from('blog_posts')
      .upsert(
        {
          ...post,
          published: PUBLISH,
          created_at: new Date().toISOString(),
        },
        { onConflict: 'slug' }
      );

    if (error) {
      console.error(`Error inserting "${post.title}": ${error.message}`);
    } else {
      console.log(`Inserted: ${post.title}`);
    }
  }
  console.log('Finished. Remember to rebuild and redeploy for changes to appear on the site.');
}

insertPosts();
