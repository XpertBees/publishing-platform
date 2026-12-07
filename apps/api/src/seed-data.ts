/**
 * Static demo content used by src/seed.ts. Everything here is fictional
 * sample data for local development.
 */

export const VERTICALS = [
  { slug: "lifestyle", name: "Lifestyle", description: "Wellness, travel, food and everyday living." },
  {
    slug: "personal-finance",
    name: "Personal Finance",
    description: "Money, markets, tax and personal finance.",
  },
  {
    slug: "technology",
    name: "Technology",
    description: "Gadgets, AI, startups and the future of tech.",
  },
  { slug: "breaking-news", name: "Breaking News", description: "Developing stories as they happen." },
] as const;

export type VerticalSlug = (typeof VERTICALS)[number]["slug"];

export const STAFF = [
  { name: "Priya Sharma", email: "priya@dailypulse.local", role: "admin", title: "Managing Editor", bio: "Runs the newsroom day to day. Fifteen years across print and digital desks." },
  { name: "Rohan Verma", email: "rohan@dailypulse.local", role: "editor", title: "Senior Editor, Technology", bio: "Covers consumer tech, AI and the Indian startup ecosystem." },
  { name: "Ananya Iyer", email: "ananya@dailypulse.local", role: "editor", title: "Senior Editor, Personal Finance", bio: "Former bank analyst who now explains money in plain language." },
  { name: "Kabir Singh", email: "kabir@dailypulse.local", role: "news_editor", title: "News Editor", bio: "Leads the breaking news desk and the overnight shift." },
  { name: "Meera Nair", email: "meera@dailypulse.local", role: "author", title: "Lifestyle Writer", bio: "Writes about food, travel and slow living from Kochi." },
  { name: "Arjun Kapoor", email: "arjun@dailypulse.local", role: "author", title: "Markets Reporter", bio: "Tracks equities, mutual funds and the RBI." },
  { name: "Sara D'Souza", email: "sara@dailypulse.local", role: "author", title: "Wellness Correspondent", bio: "Certified nutritionist and yoga teacher." },
  { name: "Vikram Rao", email: "vikram@dailypulse.local", role: "author", title: "Gadgets Reviewer", bio: "Has reviewed more than 300 phones and still loves the unboxing." },
  { name: "Neha Joshi", email: "neha@dailypulse.local", role: "seo_manager", title: "SEO Lead", bio: "Makes sure good journalism gets found." },
  { name: "Dev Malhotra", email: "dev@dailypulse.local", role: "marketing_manager", title: "Head of Partnerships", bio: "Manages sponsorships, affiliates and the newsletter." },
  { name: "Isha Gupta", email: "isha@dailypulse.local", role: "analyst", title: "Audience Analyst", bio: "Turns page views into decisions." },
] as const;

/** Which staff (by email prefix) write for which vertical. */
export const DESK: Record<VerticalSlug, string[]> = {
  lifestyle: ["meera", "sara", "priya"],
  "personal-finance": ["ananya", "arjun"],
  technology: ["rohan", "vikram"],
  "breaking-news": ["kabir", "arjun", "priya"],
};

export const TAGS: Record<VerticalSlug, string[]> = {
  lifestyle: ["Wellness", "Travel", "Food", "Recipes", "Fitness", "Mental Health", "Home", "Sleep", "Yoga", "Weekend"],
  "personal-finance": ["Investing", "Mutual Funds", "Tax", "Savings", "Credit Cards", "Insurance", "Retirement", "Budgeting", "Stocks", "Gold"],
  technology: ["AI", "Smartphones", "Startups", "Cybersecurity", "Laptops", "Apps", "Gaming", "EVs", "Reviews", "How-To"],
  "breaking-news": ["India", "World", "Economy", "Markets", "Weather", "Policy", "Elections", "Sports", "Business", "Live"],
};

type PostType =
  | "editorial" | "news" | "guide" | "review" | "comparison" | "product_recommendation" | "sponsored";

export interface SamplePost {
  title: string;
  summary: string;
  type?: PostType;
}

export const POSTS: Record<VerticalSlug, SamplePost[]> = {
  lifestyle: [
    { title: "The Slow Morning: Five Habits Worth Keeping", summary: "Small, repeatable habits that compound into a calmer, healthier daily routine." },
    { title: "A 48-Hour Guide to Pondicherry on a Budget", summary: "Cafés, quiet beaches and French Quarter walks — without spending a fortune.", type: "guide" },
    { title: "Why Your Afternoon Slump Isn't About Coffee", summary: "Blood sugar, light and posture matter more than another espresso." },
    { title: "Ten-Minute Dals for Busy Weeknights", summary: "Pressure-cooker shortcuts that still taste like home.", type: "guide" },
    { title: "The Case for a Digital Sunset", summary: "Turning screens off an hour before bed changed our writers' sleep. Here is what happened." },
    { title: "Monsoon Treks Near Mumbai, Ranked", summary: "From easy family walks to slippery ridge climbs — pick the right one for you.", type: "guide" },
    { title: "Best Air Purifiers for Indian Homes", summary: "We tested eight purifiers through a Delhi winter. Three are worth buying.", type: "review" },
    { title: "How to Start Running After 40", summary: "A gentle eight-week plan that protects your knees and your motivation.", type: "guide" },
    { title: "Millets Are Back. Here's How to Cook Them", summary: "Ragi, jowar and bajra recipes that even picky eaters enjoy." },
    { title: "The Quiet Luxury of a Weekend With No Plans", summary: "Why scheduling nothing might be the most restful thing you do." },
    { title: "Balcony Gardening for Absolute Beginners", summary: "Five plants that survive Indian summers and forgetful owners.", type: "guide" },
    { title: "Yoga vs Pilates: Which Is Right for You?", summary: "Flexibility, strength and injury recovery compared side by side.", type: "comparison" },
    { title: "Kerala's Backwaters Beyond the Houseboat", summary: "Homestays, canoe trails and toddy shops off the tourist circuit." },
    { title: "How Much Water Do You Really Need?", summary: "The eight-glass rule, examined by a nutritionist." },
    { title: "Decluttering One Drawer at a Time", summary: "A realistic, low-pressure way to reclaim your home." },
    { title: "The Best Filter Coffee Makers Under ₹3,000", summary: "Steel, brass and electric options tested for a proper South Indian brew.", type: "product_recommendation" },
    { title: "Sleep Hygiene Myths We Need to Retire", summary: "No, a nightcap does not help. Here is what the research says." },
    { title: "Sponsored: A Wellness Retreat in the Western Ghats", summary: "Three days of forest bathing, Ayurvedic meals and zero Wi-Fi.", type: "sponsored" },
    { title: "Street Food Safety: How to Eat Smart", summary: "Simple checks that let you enjoy chaat without the regret." },
    { title: "Building a Capsule Wardrobe for Humid Weather", summary: "Linen, cotton and twelve pieces that mix and match all year." },
    { title: "Desk Stretches That Actually Help", summary: "Physiotherapist-approved moves for neck, back and wrists." },
    { title: "The Rise of Solo Travel Among Indian Women", summary: "Safety tips, community groups and destinations readers love." },
  ],
  "personal-finance": [
    { title: "Before You Invest: Build Your Emergency Fund First", summary: "A plain-language starter guide to building an emergency fund before you invest.", type: "guide" },
    { title: "Old vs New Tax Regime: A Worked Example", summary: "We run the numbers for three salary levels so you don't have to.", type: "comparison" },
    { title: "SIPs Explained in Five Minutes", summary: "How systematic investment plans work and why timing matters less than you think.", type: "guide" },
    { title: "The 50/30/20 Budget, Adapted for Indian Families", summary: "Adjusting the classic rule for EMIs, parents and festival spending." },
    { title: "Best Credit Cards for Cashback This Year", summary: "Six cards compared on fees, caps and real-world rewards.", type: "comparison" },
    { title: "Term Insurance: How Much Cover Do You Need?", summary: "A simple formula, plus the riders that are worth paying for.", type: "guide" },
    { title: "Index Funds vs Active Funds: The Ten-Year Record", summary: "What a decade of data says about fees and returns." },
    { title: "How to Read Your CIBIL Report", summary: "Every section explained, and how to fix errors quickly.", type: "guide" },
    { title: "Gold in 2026: Coins, ETFs or Sovereign Bonds?", summary: "Comparing costs, taxation and liquidity for each option.", type: "comparison" },
    { title: "Paying Off a Home Loan Early: Is It Worth It?", summary: "Prepayment versus investing the surplus — the maths and the psychology." },
    { title: "NPS for Salaried Employees: The Hidden Benefits", summary: "The extra ₹50,000 deduction and how the tiers work." },
    { title: "Five Money Conversations Every Couple Should Have", summary: "Debt, goals, parents and the joint account question." },
    { title: "Fixed Deposits Are Back in Fashion. Should You Bite?", summary: "Rates are attractive, but inflation and tax still matter." },
    { title: "The Real Cost of Buy Now, Pay Later", summary: "Late fees, credit scores and the spending trap." },
    { title: "Health Insurance for Parents Over 60", summary: "Co-pays, waiting periods and the policies we would shortlist.", type: "guide" },
    { title: "How to File ITR-1 in Under 30 Minutes", summary: "A screen-by-screen walkthrough of the new income tax portal.", type: "guide" },
    { title: "Sponsored: Planning Retirement With a Robo-Advisor", summary: "How algorithm-led portfolios rebalance for you.", type: "sponsored" },
    { title: "Why Your Salary Hike Disappears: Lifestyle Creep", summary: "Spotting it early and automating your savings first." },
    { title: "PPF vs ELSS: Which Tax Saver Fits You?", summary: "Lock-ins, returns and risk compared honestly.", type: "comparison" },
    { title: "The Beginner's Guide to Reading a Stock Chart", summary: "Candles, volume and moving averages without the jargon.", type: "guide" },
    { title: "Best Budgeting Apps for 2026", summary: "Five apps that categorise UPI spends automatically.", type: "product_recommendation" },
    { title: "Freelancer Taxes: Advance Tax, GST and 44ADA", summary: "What independent workers must file and when." },
  ],
  technology: [
    { title: "On-Device AI, Explained Without the Hype", summary: "What on-device AI actually changes for everyday users — and what it does not." },
    { title: "The Best Phones Under ₹30,000 Right Now", summary: "Cameras, battery life and software updates compared after weeks of use.", type: "review" },
    { title: "Passkeys Are Here. Should You Switch?", summary: "How passwordless login works and which apps already support it.", type: "guide" },
    { title: "Inside India's Semiconductor Push", summary: "New fabs, subsidies and the talent question." },
    { title: "Laptop Buying Guide for Students", summary: "Processors, RAM and battery — what matters for college work.", type: "guide" },
    { title: "Are Foldables Finally Ready for Everyone?", summary: "Durability, price and apps have all improved. We test three." , type: "review" },
    { title: "How to Spot a UPI Scam Before It Hits You", summary: "Common tricks, red flags and what to do if you are targeted.", type: "guide" },
    { title: "The Startup Funding Winter Is Thawing", summary: "Which sectors are raising again and why investors are cautious." },
    { title: "Wireless Earbuds Compared: Budget to Premium", summary: "Noise cancellation, fit and call quality across seven pairs.", type: "comparison" },
    { title: "What Generative AI Means for Your Job", summary: "Tasks that are changing, roles that are growing and skills to learn." },
    { title: "Electric Scooters: Real-World Range Tested", summary: "We rode four popular models until the batteries died.", type: "review" },
    { title: "Five Privacy Settings to Change Today", summary: "Quick fixes for your phone, browser and social accounts.", type: "guide" },
    { title: "The Return of the Mechanical Keyboard", summary: "Why typists and gamers are going back to switches." },
    { title: "Smart TVs: OLED vs Mini-LED", summary: "Picture quality, burn-in and value for Indian living rooms.", type: "comparison" },
    { title: "Sponsored: Cloud Storage That Respects Your Privacy", summary: "End-to-end encryption, explained by our partner.", type: "sponsored" },
    { title: "How Satellite Internet Could Reach Rural India", summary: "Low-earth orbit constellations, licences and pricing." },
    { title: "The Best Smartwatches for Fitness Tracking", summary: "Heart rate, GPS and sleep accuracy tested against a chest strap.", type: "product_recommendation" },
    { title: "Open-Source AI Models You Can Run at Home", summary: "Hardware requirements and what they are good for." },
    { title: "Back Up Your Photos the Right Way", summary: "The 3-2-1 rule for families with thousands of pictures.", type: "guide" },
    { title: "Gaming on a Budget: The Best Value Consoles", summary: "Price per game hour, subscriptions and resale value." },
    { title: "Why Your Wi-Fi Is Slow (and How to Fix It)", summary: "Channels, router placement and mesh systems explained.", type: "guide" },
    { title: "Indian Language AI: Who's Building It", summary: "Startups training models on Hindi, Tamil and beyond." },
  ],
  "breaking-news": [
    { title: "Today in Brief: What to Watch", summary: "Markets, weather and the stories developing through the day — updated as they happen.", type: "news" },
    { title: "Monsoon Arrives Early Over Kerala, IMD Says", summary: "Forecasters expect above-normal rainfall across most of the country.", type: "news" },
    { title: "RBI Holds Repo Rate Steady for Third Meeting", summary: "The central bank signals caution as inflation cools.", type: "news" },
    { title: "Sensex Closes at Record High on IT Rally", summary: "Strong earnings from large-cap tech lifted benchmarks.", type: "news" },
    { title: "Metro Phase 3 Opens to Commuters", summary: "Twelve new stations promise shorter commutes across the city.", type: "news" },
    { title: "Heatwave Alert Issued for Northern States", summary: "Authorities advise staying indoors between noon and 4 pm.", type: "news" },
    { title: "Government Announces New Startup Tax Relief", summary: "Eligible startups get a three-year holiday on certain levies.", type: "news" },
    { title: "Cricket: India Clinch Series With Last-Over Win", summary: "A tense chase sealed the series 2–1.", type: "news" },
    { title: "Fuel Prices Unchanged for Sixth Straight Week", summary: "Oil marketing companies hold rates despite crude swings.", type: "news" },
    { title: "Global Markets Steady Ahead of Fed Decision", summary: "Investors await guidance on the pace of rate cuts.", type: "news" },
    { title: "New Rules for Online Gaming Platforms Take Effect", summary: "KYC, spending limits and grievance officers now mandatory.", type: "news" },
    { title: "Cyclone Warning for Odisha Coast", summary: "Fishermen told to return to shore; evacuation plans ready.", type: "news" },
    { title: "Rupee Strengthens Against the Dollar", summary: "Foreign inflows support the currency for a third session.", type: "news" },
    { title: "Major Airline Adds 20 New Domestic Routes", summary: "Tier-2 cities get direct connections from the winter schedule.", type: "news" },
    { title: "Explainer: What the New Data Protection Rules Mean", summary: "Consent, data deletion and penalties in plain language." },
    { title: "GDP Growth Beats Estimates in Latest Quarter", summary: "Manufacturing and services both posted strong numbers.", type: "news" },
    { title: "Board Exam Results Declared; Pass Rate Rises", summary: "How to check results and apply for re-evaluation.", type: "news" },
    { title: "Election Commission Announces Poll Schedule", summary: "Voting in five phases; counting next month.", type: "news" },
    { title: "City Air Quality Improves After Week of Rain", summary: "AQI drops to 'satisfactory' for the first time this season.", type: "news" },
    { title: "Explainer: Why Onion Prices Keep Swinging", summary: "Storage, exports and weather all play a part." },
  ],
};

/** Paragraph / heading / list / quote pools per vertical — mixed into bodies. */
export const POOLS: Record<
  VerticalSlug,
  { paragraphs: string[]; headings: string[]; lists: string[][]; quotes: string[] }
> = {
  lifestyle: {
    paragraphs: [
      "The idea sounds simple, but the details matter. Readers who tried it for three weeks told us the first few days were the hardest, and that the benefits arrived quietly rather than all at once.",
      "Experts we spoke to agreed on one thing: consistency beats intensity. A modest routine you can keep on a busy Tuesday is worth more than an ambitious plan you abandon by Friday.",
      "Cost is often the hidden barrier. Fortunately, most of what we recommend needs nothing more than a little time and a willingness to experiment.",
      "Seasonality plays a bigger role in India than most guides admit. What works in a dry Bengaluru winter may need adjusting for a sticky Chennai summer.",
      "Families with young children face different constraints. We asked parents how they adapted, and their workarounds were surprisingly creative.",
      "If you only remember one thing, make it this: start small, notice how you feel, and adjust. There is no single right answer.",
      "Local knowledge is underrated. Ask the people who live there, cook it every day or have done it for decades — they will often save you hours of trial and error.",
      "Our team tested each suggestion over several weeks, noting what was easy to sustain and what quietly fell away.",
    ],
    headings: ["Why it matters", "How to get started", "What the experts say", "Common mistakes", "Our verdict", "Making it stick"],
    lists: [
      ["Start with ten minutes a day", "Keep a simple log", "Review progress every Sunday", "Adjust rather than quit"],
      ["Carry a refillable bottle", "Pack light, breathable layers", "Book stays with flexible cancellation", "Download offline maps"],
      ["Soak overnight for softer texture", "Use a heavy-bottomed pan", "Temper spices at the end", "Finish with lemon and coriander"],
    ],
    quotes: [
      "Small changes, repeated, are what actually change a life.",
      "You don't need a retreat. You need a routine you enjoy.",
      "The best trip is the one where you leave room for surprises.",
    ],
  },
  "personal-finance": {
    paragraphs: [
      "The numbers are less intimidating once you break them down. Start with your monthly take-home pay, subtract fixed commitments, and see what is genuinely left.",
      "Taxes change the picture more than most people expect. A product with a higher headline return can lose its edge once you account for how gains are taxed.",
      "Liquidity matters. Money you might need within three years should not sit in volatile assets, however tempting recent returns look.",
      "Costs compound just like returns. A 1% difference in annual fees can mean lakhs over a twenty-year horizon.",
      "Behaviour is the biggest risk. Most investors underperform their own funds because they buy after rallies and sell after falls.",
      "Before acting on any of this, check your own situation — income stability, dependants and existing loans all change the right answer.",
      "Automation is your friend. Setting up transfers on salary day removes willpower from the equation.",
      "Read the fine print on fees, lock-ins and exit loads. They are rarely highlighted in advertisements.",
    ],
    headings: ["The short answer", "Running the numbers", "Tax implications", "Risks to consider", "Who should choose what", "Bottom line"],
    lists: [
      ["Three to six months of expenses in a liquid fund", "Term insurance before investments", "Health cover for the whole family", "Then start SIPs"],
      ["Check the expense ratio", "Look at five-year rolling returns", "Compare against the benchmark", "Avoid frequent switching"],
      ["Collect Form 16 and AIS", "Verify TDS credits", "Claim eligible deductions", "E-verify within 30 days"],
    ],
    quotes: [
      "Time in the market beats timing the market.",
      "An emergency fund is not an investment. It is insurance for your investments.",
      "If you can't explain where your money goes, you don't have a budget yet.",
    ],
  },
  technology: {
    paragraphs: [
      "On paper the specifications look similar, but real-world use tells a different story. Software updates, thermal management and battery tuning make a large difference after the first month.",
      "Privacy deserves a closer look. Check what data leaves your device, where it is stored and whether you can opt out.",
      "Price drops come quickly in this category. If you are not in a hurry, waiting for the next festive sale can save a meaningful amount.",
      "For most people, the mid-range option is the sweet spot. Flagship features trickle down faster than ever.",
      "We used each device as our daily driver, not just in a lab, and noted the small annoyances that spec sheets never mention.",
      "Indian conditions — heat, dust and patchy networks — expose weaknesses that reviews from other markets miss.",
      "Developers we interviewed were cautiously optimistic, pointing to better tools but warning about overhyped marketing.",
      "Security is a moving target. Enable automatic updates and two-factor authentication everywhere you can.",
    ],
    headings: ["What's new", "How we tested", "Performance and battery", "Privacy and security", "Who should buy it", "The verdict"],
    lists: [
      ["Enable two-factor authentication", "Use a password manager", "Review app permissions monthly", "Keep the OS updated"],
      ["Battery: 5,000 mAh or more", "At least four years of updates", "Display: 120 Hz AMOLED", "Storage: 128 GB minimum"],
      ["Never share OTPs", "Verify UPI IDs before paying", "Ignore 'refund' calls asking for PINs", "Report fraud on 1930"],
    ],
    quotes: [
      "The best gadget is the one that gets out of your way.",
      "AI won't replace you, but someone using AI well might.",
      "If a deal looks too good to be true, it's probably a scam.",
    ],
  },
  "breaking-news": {
    paragraphs: [
      "Officials said further details would be released later in the day. This story is developing and will be updated.",
      "Analysts said the move was largely expected, though the tone of the accompanying statement drew attention.",
      "Residents in affected areas have been advised to follow local advisories and avoid non-essential travel.",
      "Market participants reacted calmly, with volumes close to their monthly average.",
      "The announcement follows weeks of consultation with industry bodies and state governments.",
      "Opposition leaders welcomed parts of the decision but called for more clarity on implementation.",
      "Data released on Friday showed a broad-based improvement, though economists cautioned against reading too much into a single quarter.",
      "Emergency teams have been placed on standby, and helpline numbers have been shared on official channels.",
    ],
    headings: ["What happened", "Why it matters", "Reactions", "What happens next", "Key numbers"],
    lists: [
      ["Helpline: 112", "Follow official advisories", "Avoid sharing unverified forwards"],
      ["Benchmark index up 1.2%", "IT sector led gains", "Rupee firmer by 15 paise", "Crude steady near $80"],
      ["Phase 1: next month", "Phase 5: six weeks later", "Counting: the week after"],
    ],
    quotes: [
      "We are monitoring the situation closely and will act as needed.",
      "This is a positive step, but implementation will be the real test.",
      "The data shows resilience across sectors.",
    ],
  },
};

export const PRODUCTS = [
  { name: "The Emergency Fund Workbook", slug: "emergency-fund-workbook", price: 19900, description: "A 40-page printable workbook to size, build and automate your emergency fund." },
  { name: "Tax Season Toolkit 2026", slug: "tax-season-toolkit-2026", price: 49900, description: "Spreadsheets, checklists and a deduction finder for salaried filers." },
  { name: "30-Day Slow Morning Planner", slug: "slow-morning-planner", price: 14900, description: "A printable planner to build calmer, healthier morning habits." },
  { name: "Beginner's Guide to Index Investing (eBook)", slug: "index-investing-ebook", price: 29900, description: "Everything you need to start passive investing in India, in 120 pages." },
  { name: "Household Budget Template (Google Sheets)", slug: "household-budget-template", price: 9900, description: "Auto-categorising budget sheet built for UPI-heavy households." },
  { name: "Cyber Safety Handbook for Families", slug: "cyber-safety-handbook", price: 19900, description: "Protect parents and kids from scams, phishing and identity theft." },
  { name: "The Weeknight Dal Cookbook", slug: "weeknight-dal-cookbook", price: 24900, description: "Fifty quick, comforting dal recipes with pressure-cooker timings." },
  { name: "Freelancer Finance Masterclass", slug: "freelancer-finance-masterclass", price: 99900, description: "Video course on invoicing, GST, advance tax and retirement for freelancers." },
];

export const AFFILIATES = [
  { title: "Zerodha — Open a Demat Account", slug: "zerodha", targetUrl: "https://zerodha.com/open-account", category: "personal-finance" },
  { title: "Groww — Start a SIP", slug: "groww", targetUrl: "https://groww.in/mutual-funds", category: "personal-finance" },
  { title: "PolicyBazaar — Compare Term Plans", slug: "policybazaar", targetUrl: "https://www.policybazaar.com/", category: "personal-finance" },
  { title: "Amazon — Best Air Purifiers", slug: "amazon-air-purifiers", targetUrl: "https://www.amazon.in/s?k=air+purifier", category: "lifestyle" },
  { title: "Amazon — Filter Coffee Makers", slug: "amazon-filter-coffee", targetUrl: "https://www.amazon.in/s?k=south+indian+filter+coffee", category: "lifestyle" },
  { title: "Flipkart — Phones Under ₹30,000", slug: "flipkart-phones", targetUrl: "https://www.flipkart.com/mobiles", category: "technology" },
  { title: "Amazon — Wireless Earbuds", slug: "amazon-earbuds", targetUrl: "https://www.amazon.in/s?k=wireless+earbuds", category: "technology" },
  { title: "Croma — Smart TVs", slug: "croma-tvs", targetUrl: "https://www.croma.com/televisions-accessories/c/997", category: "technology" },
  { title: "MakeMyTrip — Pondicherry Hotels", slug: "mmt-pondicherry", targetUrl: "https://www.makemytrip.com/hotels/pondicherry-hotels.html", category: "lifestyle" },
  { title: "Cult.fit — Free Trial", slug: "cultfit", targetUrl: "https://www.cult.fit/", category: "lifestyle" },
  { title: "BankBazaar — Cashback Credit Cards", slug: "bankbazaar-cards", targetUrl: "https://www.bankbazaar.com/credit-card.html", category: "personal-finance" },
  { title: "Amazon — Smartwatches", slug: "amazon-smartwatches", targetUrl: "https://www.amazon.in/s?k=smartwatch", category: "technology" },
  { title: "Notion — Free Planner Templates", slug: "notion-templates", targetUrl: "https://www.notion.so/templates", category: "lifestyle", active: false },
];

export const BANNERS = [
  { title: "Tax Season Toolkit — 20% off", placement: "home_hero", linkUrl: "/products/tax-season-toolkit-2026" },
  { title: "Subscribe to The Morning Pulse", placement: "sidebar", linkUrl: "/newsletter" },
  { title: "Open a demat account in 10 minutes", placement: "in_article", linkUrl: "/go/zerodha" },
  { title: "Monsoon travel deals", placement: "sidebar", linkUrl: "/go/mmt-pondicherry" },
  { title: "Freelancer Finance Masterclass", placement: "in_article", linkUrl: "/products/freelancer-finance-masterclass" },
  { title: "Festive sale — phones", placement: "home_hero", linkUrl: "/go/flipkart-phones", active: false },
];

export const REDIRECTS = [
  { from: "/news", to: "/category/breaking-news", statusCode: 301 },
  { from: "/finance", to: "/category/personal-finance", statusCode: 301 },
  { from: "/tech", to: "/category/technology", statusCode: 301 },
  { from: "/subscribe", to: "/newsletter", statusCode: 302 },
  { from: "/old/emergency-fund", to: "/article/before-you-invest-build-your-emergency-fund-first", statusCode: 301 },
  { from: "/shop", to: "/products/tax-season-toolkit-2026", statusCode: 302 },
];

export const RSS_SOURCES = [
  { name: "Economic Times — B2B", url: "https://b2b.economictimes.indiatimes.com/rss", category: "breaking-news", active: true },
  { name: "BBC News — World", url: "https://feeds.bbci.co.uk/news/world/rss.xml", category: "breaking-news", active: true },
  { name: "TechCrunch", url: "https://techcrunch.com/feed/", category: "technology", active: true },
  { name: "The Verge", url: "https://www.theverge.com/rss/index.xml", category: "technology", active: false },
];

export const FIRST_NAMES = ["Aditi", "Rahul", "Sneha", "Karan", "Pooja", "Amit", "Divya", "Nikhil", "Riya", "Siddharth", "Tanvi", "Varun", "Kavya", "Manish", "Shreya", "Yash", "Anjali", "Harsh", "Lakshmi", "Farhan", "Zoya", "Gaurav", "Nisha", "Aman", "Deepa", "Rajesh", "Swati", "Imran", "Jaya", "Omkar"];
export const LAST_NAMES = ["Patel", "Reddy", "Khan", "Mishra", "Das", "Pillai", "Bose", "Chopra", "Menon", "Saxena", "Agarwal", "Banerjee", "Kulkarni", "Fernandes", "Shetty", "Sinha", "Chauhan", "Joshi", "Naidu", "Ghosh"];
export const EMAIL_DOMAINS = ["example.com", "example.in", "mail.example.org", "inbox.example.net"];

export const COMMENTS = [
  "This was really helpful, thank you for explaining it so clearly.",
  "I tried this last month and can confirm it works.",
  "Could you do a follow-up for people living in smaller cities?",
  "Great article. Sharing this with my family group.",
  "I disagree with the third point — in my experience it's the opposite.",
  "Finally someone explains this without jargon!",
  "Bookmarked. Will come back to this when I file my returns.",
  "The numbers in the example section were eye-opening.",
  "Any recommendations for people on a tighter budget?",
  "Well researched. Would love to see sources linked next time.",
  "My parents keep asking me about this — sending them the link.",
  "Short, practical and to the point. More of this please.",
  "Is this still valid after the latest rule change?",
  "Loved the photos in this one.",
  "Waiting for part two!",
];
export const SPAM_COMMENTS = [
  "Earn ₹50,000 daily from home!!! Click my profile",
  "Best crypto signals, DM me on telegram",
  "cheap followers visit my site now",
];
