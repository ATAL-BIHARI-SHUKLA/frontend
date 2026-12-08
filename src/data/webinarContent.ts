// =============================================================================
// SINGLE SOURCE OF TRUTH: TechLearns AI & ML Webinar Landing Page Content
// Edit placeholders in [square brackets] here without touching layout code.
// =============================================================================

// Countdown target date/time (ISO 8601 with +05:30 IST offset)
// Change this ONE constant to update the live countdown timer everywhere.
export const WEBINAR_TARGET_DATE = "2026-12-20T19:00:00+05:30";

export const SECTION_1_HERO = {
  ribbon:
    "Without a PhD · Without Heavy Maths · Without Expensive Degrees · Beginner Friendly",
  tag: "LIVE WEBINAR",
  headline: "AI & Machine Learning Career Masterclass",
  subheadline: "Get Career Roadmaps for Freshers & Working Professionals",
  button: "APPLY NOW – ONLY ₹49",
  badge: "LIMITED SEATS",
};

export const SECTION_2_DETAILS = {
  price: "₹49",
  originalPrice: "₹99",
  dateLabel: "Date:",
  dateValue: "[Date]",
  timeLabel: "Time:",
  timeValue: "[7:00 pm IST]",
  durationLabel: "Duration:",
  durationValue: "2 Hours",
  platformLabel: "Platform:",
  platformValue: "Zoom (Live & Interactive)",
  countdownLabel: "REGISTRATION CLOSES IN:",
};

export const SECTION_3_SPEAKER = {
  name: "[Speaker Name]",
  subtitle: "Founder, TechLearns | Ex-[Company 1], [Company 2] | [00K+] Community",
  chips: ["[Company 1]", "[Company 2]", "[Company 3]"],
};

export const SECTION_4_ROADMAPS = {
  label: "4 HIGH PAYING AI CAREER ROADMAPS",
  headline: "Your Path to a Better Future",
  subline: "In-demand careers. High salaries. Future-proof.",
  cards: [
    {
      num: "1.",
      title: "ML ENGINEER (Complete Roadmap):",
      desc: "Python, ML algorithms, model building, projects, salary insights & career growth",
    },
    {
      num: "2.",
      title: "DATA SCIENTIST (Complete Roadmap):",
      desc: "Statistics, data analysis, visualization, tools, projects, salary insights & career growth",
    },
    {
      num: "3.",
      title: "GEN AI / LLM ENGINEER (Complete Roadmap):",
      desc: "Prompt engineering, RAG, AI agents, APIs, projects, salary insights & career growth",
    },
    {
      num: "4.",
      title: "MLOps ENGINEER (Complete Roadmap):",
      desc: "Model deployment, cloud (AWS/Azure/GCP), pipelines, certifications, salary insights & career growth",
    },
  ],
  unlockTitle: "UNLOCK THIS IN OUR 2 HOUR MASTERCLASS",
  unlockBody:
    "Get the complete roadmaps, skills, tools, projects, salary insights and career growth strategies.",
  unlockNoteLead: "2 HOURS TRANSFORMATION:",
  unlockNoteBody:
    "In the masterclass, [Speaker Name] breaks down EACH path in detail: skills required, timeline, salary progression, companies hiring, mistakes to avoid, success stories.",
};

export const SECTION_5_TECH_STACK = {
  headline: "The Tech Stack Behind Every AI Career",
  groups: [
    {
      label: "Core:",
      items: ["Python", "SQL", "Pandas", "NumPy", "Git"],
    },
    {
      label: "Machine learning:",
      items: ["scikit-learn", "XGBoost", "TensorFlow / PyTorch"],
    },
    {
      label: "Gen AI:",
      items: [
        "LLM APIs",
        "Prompt Engineering",
        "RAG",
        "Vector Databases",
        "AI Agents",
      ],
    },
    {
      label: "Deployment:",
      items: ["Docker", "FastAPI", "AWS / Azure / GCP", "MLOps basics"],
    },
    {
      label: "Data and BI:",
      items: ["Excel", "Power BI / Tableau", "Statistics"],
    },
  ],
};

export const SECTION_6_UNCOMFORTABLE_TRUTH = {
  title: "The Uncomfortable Truth",
  cards: [
    {
      lead: "Fresh Graduate?",
      body: 'Everyone says "learn AI" but nobody tells you where to start. Python? Maths? Which course? → Confused and stuck.',
    },
    {
      lead: "Working Professional?",
      body: "Spent money on AI courses and certificates. Still in the same role, same salary. → Why isn't it working?",
    },
    {
      lead: "0–5 Years Experience?",
      body: "Your friend moved into an AI role and earns double. Same college, same batch. → What's different?",
    },
    {
      lead: "Any Background?",
      body: "Every month you stay stuck = ₹50,000+ in lost opportunity.",
    },
  ],
  bridgeLine:
    "Whether you're starting fresh or restarting your career, this masterclass shows you EXACTLY what path to take.",
  button: "APPLY NOW – ONLY ₹49",
  meta: "Investment: ₹49 | Duration: 2 Hours | Format: Live + Interactive",
};

export const SECTION_7_WHY_STUCK = {
  headline: "Why Are You Stuck? (Fresher or Experienced)",
  subline: "Here's what's keeping you from a high-paying AI career:",
  cards: [
    {
      num: "1.",
      title: "THE FRESHER CONFUSION:",
      body: 'Graduated 6 months ago. Applied to 100 jobs. Got rejected, or got ₹3–4 LPA offers you can\'t accept.',
      result: 'Everyone says "learn AI" but you don\'t know the first step. Parents are worried.',
    },
    {
      num: "2.",
      title: "THE CERTIFICATE TRAP:",
      body: "Spent lots of money on random AI certificates. Still low salary or no job.",
      result: "Certificates don't equal jobs anymore. You're just another certificate holder.",
    },
    {
      num: "3.",
      title: "THE EXPERIENCE PARADOX:",
      body: 'You have "5 years experience", but it\'s 1 year of skill repeated 5 times.',
      result: "Freshers with the right skills get hired over you. Painful, but true.",
    },
    {
      num: "4.",
      title: "THE TUTORIAL LOOP:",
      body: "Watched 100+ ML tutorials. Started 10 courses. Completed 0.",
      result: "6–12 months wasted. Zero projects. Still confused about what to learn.",
    },
    {
      num: "5.",
      title: "THE MATHS FEAR:",
      body: "Believing you need a PhD or advanced maths to start in AI.",
      result: "You never begin, while others are building real projects.",
    },
    {
      num: "6.",
      title: 'THE "I\'LL START LATER" CURSE:',
      body: 'Planning to learn AI "after this project" or "next month" for 6–12 months now.',
      result: "Time passing. Peers progressing. You're still at the same place.",
    },
  ],
};

export const SECTION_8_NIGHT_QUESTIONS = {
  title: "The Questions That Keep You Up at Night",
  items: [
    {
      who: "Fresher:",
      question: '"Will I ever get a good job? Or am I stuck with ₹3–4 LPA forever?"',
    },
    {
      who: "Professional:",
      question: '"Will I be stuck at ₹6–8 LPA while others in AI earn much more?"',
    },
    {
      who: "Student:",
      question: '"Will AI take my job before I even get one?"',
    },
  ],
  answerPrefix: "Answer:",
  answerBig: "YES.",
  answerRest: "If nothing changes. If you don't choose the RIGHT path.",
};

export const SECTION_9_AI_CHANGING_JOBS = {
  headline: "AI Won't Replace You. Someone Who Uses AI Better Will.",
  automatedTitle: "Being automated:",
  automatedText:
    "repetitive data entry, basic reporting, simple support queries, routine testing",
  growingTitle: "Growing fast:",
  growingText:
    "AI product development, data and ML roles, AI automation, model deployment and monitoring, AI-assisted work in every field",
  message:
    'The question isn\'t "Will AI take my job?" It\'s "Am I on the side that builds with AI or the side that gets replaced by it?"',
};

export const SECTION_10_SPEAKER_VIDEO = {
  label: "THE AI & ML CAREER ROADMAP MASTERCLASS",
  headline:
    "From [Speaker Name] Himself: Why This Session Matters More Than You Think",
  videoPlaceholder: "[Play-button intro video, 60–90 seconds]",
  outcomesLead: "2 Hours That Will Change Everything.",
  outcomesSub: "By the end of this masterclass, you'll have:",
  outcomes: [
    "Complete clarity on which AI path to choose (no more confusion)",
    "A step-by-step roadmap to move toward higher-paying AI roles (timeline, skills, strategy)",
    "The truth about why you're stuck (uncomfortable but necessary)",
    "4 proven career paths that don't need a PhD (detailed breakdown)",
    'An action plan to start immediately (not "someday", NOW)',
  ],
  button: "I WANT TO CHANGE THIS – ₹49",
};

export const SECTION_11_DISCOVER = {
  title: "What You'll Discover",
  parts: [
    {
      title: "PART 1: WHY YOU'RE FAILING.",
      body: "The Brutal Truth. The REAL reason your skills aren't turning into AI job offers. Why recruiters reject resumes in seconds.",
    },
    {
      title: "PART 2: THE 4 PATHS.",
      body: "The 4 High-Paying AI Paths. ML Engineering, Data Science, Gen AI / LLM Engineering, MLOps: a detailed breakdown of each.",
    },
    {
      title: "PART 3: YOUR ROADMAP.",
      body: "Your Personal Roadmap. Decision framework, timeline reality check, investment required, how to learn while working.",
    },
    {
      title: "PART 4: FAST-TRACK.",
      body: "Fast-Track Strategy. How to build projects and a portfolio that get you shortlisted. Live success stories. [Add real examples]",
    },
  ],
};

export const SECTION_12_MATHS_CODING = {
  headline: "How Much Maths & Coding Do You Really Need?",
  subline: 'Honest answer, path by path. No "zero coding" promises.',
  headers: ["Path", "Python", "Maths / Stats", "SQL", "Cloud"],
  rows: [
    ["ML Engineer", "High", "Medium", "Medium", "Medium"],
    ["Data Scientist", "High", "Medium to High", "High", "Low"],
    ["Gen AI / LLM Engineer", "Medium", "Low to Medium", "Low", "Medium"],
    ["MLOps Engineer", "Medium", "Low", "Medium", "High"],
  ],
  note: "Every AI path needs some Python. The good news: you need far less maths than most people fear to start, and the masterclass shows exactly how much each path needs.",
};

export const SECTION_13_STARTING_POINT = {
  headline: "Your Background Decides Your Roadmap",
  cards: [
    {
      title: "Non-IT background (BCom / BA / BSc / BBA):",
      body: "Start with Python and data basics. Best first paths: Data Analyst, then Data Scientist. Realistic timeline: [9–12 months].",
    },
    {
      title: "IT support / testing / non-coding IT role:",
      body: "You already know systems and troubleshooting. Best first paths: MLOps, or Data Analyst moving to ML. Timeline: [8–12 months].",
    },
    {
      title: "Software developer:",
      body: "You already code. Best first paths: Gen AI / LLM Engineer or ML Engineer. Timeline: [4–8 months].",
    },
    {
      title: "Data / analyst background:",
      body: "You already have SQL and reporting skills. Best first paths: Data Scientist or ML Engineer. Timeline: [4–8 months].",
    },
  ],
  closingLine: "In the masterclass, we show you which one is YOURS.",
};

export const SECTION_14_CAREER_LADDER = {
  headline: 'Your First AI Job Won\'t Be "Senior ML Engineer". Here\'s the Real Ladder.',
  steps: [
    {
      label: "Step 1: Entry roles:",
      roles:
        "Data Analyst · Junior Data Scientist · AI / Python Developer · AI Operations / Prompt roles",
    },
    {
      label: "Step 2: After 1–2 years:",
      roles: "Data Scientist · ML Engineer · Gen AI Developer",
    },
    {
      label: "Step 3: After 3–5 years:",
      roles: "Senior ML Engineer · MLOps Lead · AI Solutions Architect",
    },
  ],
  closingLine:
    "Everyone starts at step 1. The masterclass shows you how to get there faster, and how to avoid the common mistakes freshers make.",
};

export const SECTION_15_PROJECTS = {
  headline: "Certificates Don't Get You Hired. Projects Do.",
  subheading: "Sample portfolio projects:",
  projects: [
    "Resume screening or job-matching tool",
    "Customer churn prediction model",
    "Chatbot that answers questions from your own documents (RAG)",
    "Sales or demand forecasting dashboard",
    "Deployed ML app (FastAPI + Docker + cloud)",
  ],
  closingLine:
    "In the masterclass, you'll learn which 2–3 projects matter for YOUR path, and how to show them on GitHub and LinkedIn.",
};

export const SECTION_16_INTERVIEWS = {
  headline: "What Recruiters Actually Ask in AI/ML Interviews",
  bullets: [
    "Python and SQL coding questions",
    "ML basics: overfitting, bias vs variance, evaluation metrics",
    'A project walkthrough: "Explain what you built and why"',
    "Case study / problem solving",
    "For Gen AI roles: prompts, RAG design, hallucination handling",
  ],
  closingLine: "We share the interview roadmap for each path in the masterclass.",
  button: "SECURE MY SEAT – ₹49",
};

export const SECTION_17_INSTRUCTOR = {
  label: "WHY YOU SHOULD LISTEN TO [SPEAKER NAME]",
  headline: "Not Just a Trainer, A Top Industry Expert",
  achievementsLead: "Professional achievements:",
  achievementsBody:
    "Worked at [Company 1], [Company 2], [Company 3]. [Add 1 line about each.]",
  educationHeading: "Education & training expertise:",
  educationBullets: [
    "[Degree, University]",
    "[00]+ years of training experience (since [year])",
    "[AI/ML certifications, e.g. Google, AWS, Azure]",
    "[Specialisation, e.g. Machine Learning, Generative AI, Cloud AI]",
    "Industry-certified trainer",
  ],
  doneHeading: "[Speaker Name] has actually done what he teaches:",
  notItems: [
    "Not a theory teacher who's never worked in real companies",
    "Not someone teaching just for money",
    "Not reading from outdated slides",
  ],
  yesItems: [
    "[Real industry experience, e.g. worked on production ML systems at X]",
    "Knows exactly what companies test in AI/ML interviews",
    "Understands the real path from basics to a job-ready AI portfolio",
    "Built TechLearns from zero to [00K+] learners",
  ],
  closingLine:
    "When you learn from [Speaker Name], you're learning from someone who has walked the exact path you want to walk.",
};

export const SECTION_18_TIMELINE = {
  title: "He built TechLearns from zero",
  events: [
    {
      year: "[Year]:",
      text: "Started with [first step, e.g. a YouTube channel sharing tech knowledge]",
    },
    { year: "[Year]:", text: "Grew to [00,000]+ learners" },
    { year: "[Year]:", text: "Launched structured training programs" },
    { year: "[Year]:", text: "[Key career move]" },
    {
      year: "2026:",
      text: "Built a [00,000]+ learner community and helped [0,000]+ learners [placed/upskilled]",
    },
  ],
  quoteLabel: "Teaching philosophy (quote):",
  quoteText:
    '"[Add 2–3 lines in the speaker\'s own words: why he started TechLearns, what he wants learners to get.]"',
};

export const SECTION_19_TRACK_RECORD = {
  title: "Track record that speaks",
  disclaimer: "Only use numbers you can prove.",
  stats: [
    "[000,000]+ YouTube subscribers: built through value-driven content",
    "[0,000]+ learners placed: in companies like [Company names]",
    "[000,000]+ community members: across YouTube, Telegram, Instagram",
    "[4.x]/5 star rating: from [000]+ verified Google reviews",
    "[00]%+ placement success rate: students getting jobs within [6–12] months",
  ],
  recognizedHeading: "Recognized industry expert:",
  recognizedBullets: [
    "Regular speaker at tech career webinars and workshops",
    "Consulted by IT professionals for career guidance",
    "Known for making complex AI and ML concepts simple",
    "Trusted by both freshers and experienced professionals",
  ],
  workingAt:
    "Students working at: [Company logos] ...and [000]+ other companies globally",
};

export const SECTION_20_STORIES = {
  headline:
    "[0,000]+ Professionals Transformed. Freshers & Experienced, Both Succeeding.",
  helperNote: "Use only real stories, with the person's permission. Format for each:",
  stories: [
    {
      label: "Fresher",
      quote: '"[Real testimonial in the learner\'s own words]"',
      before: "[role, salary]",
      after: "[role, company, salary]",
      timeline: "[months]",
      name: "[Name], [Background → New Role]",
    },
    {
      label: "Working Professional",
      quote: '"[Real testimonial in the learner\'s own words]"',
      before: "[role, salary]",
      after: "[role, company, salary]",
      timeline: "[months]",
      name: "[Name], [Background → New Role]",
    },
    {
      label: "Career Switcher",
      quote: '"[Real testimonial in the learner\'s own words]"',
      before: "[role, salary]",
      after: "[role, company, salary]",
      timeline: "[months]",
      name: "[Name], [Background → New Role]",
    },
  ],
  footerNote: "Show 3 stories: one fresher, one working professional, one career switcher.",
  button: "SECURE MY SEAT – ₹49",
};

export const SECTION_21_FOR_YOU = {
  title: "This Masterclass is For You If",
  forYou: [
    "You're a fresh graduate. Confused about career. Don't like heavy coding. Getting ₹3–4 LPA offers or no job. Parents worried. Need clear direction NOW.",
    "You're stuck at low salary. Earning ₹5–8 LPA despite 2–5 years of experience. 5% annual increments are not enough.",
    "You're a final year student. Placement season is coming. You want to stand out from the crowd.",
    "You're in support / testing / non-tech work. Night shifts, monotonous tasks. Want to move into a technical, future-proof role.",
    "You have certificates but no direction. Spent money on courses. Not translating into a better job or salary. Need clear direction.",
    "You're afraid of being left behind. AI and automation are changing every job. Want to future-proof your career NOW before it's too late.",
  ],
  notForYouHeading: "This is NOT for you if:",
  notForYou: [
    "You're looking for get-rich-quick schemes",
    "You're not willing to invest 10–15 hours a week for 6–12 months",
    "You expect magic without work",
    "You're already an AI professional earning ₹20+ LPA and satisfied",
  ],
  button: "APPLY NOW – ONLY ₹49",
};

export const SECTION_22_FAQ = {
  title: "Your Questions, Answered (FAQ)",
  items: [
    {
      q: "1. Is this really worth ₹49?",
      a: "Three more years stuck at ₹6 LPA is about ₹18 lakh. Someone with in-demand AI skills can earn far more over the same period. ₹49 for clarity that helps you avoid years of wrong effort? Absolutely worth it.",
    },
    {
      q: "2. I'm a complete fresher with ZERO IT experience. Is this for me?",
      a: "Yes. We start from the basics and show you the exact first steps, which path suits your background, and how long it will realistically take.",
    },
    {
      q: "3. I have 5 years of experience but low salary. Too late for me?",
      a: "No. Your experience is an advantage. We show you how to move into AI/ML roles using what you already know.",
    },
    {
      q: "4. Will I learn technical skills in the webinar?",
      a: "The webinar is a career roadmap session: paths, skills, tools, projects and strategy. Hands-on technical learning happens in training programs. [Add what you cover live.]",
    },
    {
      q: "5. What if I can't attend live?",
      a: "[Add replay policy, e.g. replay sent to registered participants for 48 hours.]",
    },
    {
      q: "6. I don't like coding. Are these paths really non-coding?",
      a: "Every AI path needs some Python, but you can start from zero. Section 12 shows how much coding and maths each path needs.",
    },
    {
      q: "7. Will you try to sell a course in the webinar?",
      a: "The session is a roadmap session. At the end we will share details of our training programs for those interested. There is no pressure to buy.",
    },
    {
      q: "8. Which path is best for me?",
      a: "It depends on your background, goals and time. We give a simple decision framework in the masterclass.",
    },
    {
      q: "9. Do I need a laptop or any software?",
      a: "[Answer, e.g. a phone is enough to attend; a laptop is helpful for follow-up practice.]",
    },
    {
      q: "10. Is the ₹49 refundable?",
      a: "[Your policy.]",
    },
  ],
  button: "APPLY NOW – ONLY ₹49",
};

export const SECTION_23_TWO_CHOICES = {
  title: "You Have Two Choices",
  choice1: {
    heading: "CHOICE 1: Continue as you are",
    bullets: [
      "Fresher: accept a ₹3–4 LPA offer, stay stuck",
      "Professional: stay at ₹6–8 LPA, hope for a miracle",
      "Watch peers move ahead in AI",
      'Keep planning "next month"',
      "1 year later: still at the same place",
    ],
    outcomeLead: "Where you'll be in 3 years:",
    outcomeBody:
      'same role, small raise, and regret: "I had a chance, I didn\'t take it."',
  },
  choice2: {
    heading: "CHOICE 2: Invest ₹49",
    bullets: [
      "Attend the 2-hour masterclass",
      "Get complete clarity on YOUR path",
      "Learn the roadmap to a high-paying AI career",
      "Start learning TODAY",
      "8–12 months later: job-ready (with consistent effort)",
    ],
    outcomeLead: "Where you could be in 3 years:",
    outcomeBody:
      "a skilled AI professional with a better role, stronger salary, and a career you chose. Results depend on your effort.",
  },
};

export const SECTION_24_FINAL_CTA = {
  headline:
    "Where do you want to be in 3 years? Stuck or Transformed? You decide. Right now.",
  button: "APPLY NOW – ONLY ₹49",
};

export const SECTION_25_BONUSES = {
  headline: "Register for ₹49 and Get These FREE",
  items: [
    "AI Career Roadmap PDF (all 4 paths)",
    "50 AI Project Ideas list",
    "AI-ready Resume Template",
    "Access to the private WhatsApp community",
  ],
  note: "Bonuses for live attendees: [confirm what you will actually deliver].",
};

export const SECTION_26_TRUST = {
  headline: "No Surprises. Here's What to Expect.",
  items: [
    "Live Q&A: [20–30] minutes at the end to ask your questions",
    "Refund policy: [e.g. if you attend and don't find it useful, we refund your ₹49, state your real policy]",
    "Replay: [state your policy]",
    "About our programs: The webinar is a career-roadmap session. At the end, we will tell you about our training programs. Buying anything is completely optional.",
    "Speaker profile: [LinkedIn link]",
    "Support: [WhatsApp number / email]",
  ],
};

export const SECTION_27_SECURE_SEAT = {
  tag: "₹49 LIVE MASTERCLASS",
  heading: "Here's exactly what happens after you register:",
  steps: [
    {
      num: "1.",
      title: "Instant Confirmation:",
      body: "Confirmation email & WhatsApp message right away",
    },
    {
      num: "2.",
      title: "Zoom Link Sent:",
      body: "Your private joining link, 1 hour before we go live",
    },
    {
      num: "3.",
      title: "Reminder Sent:",
      body: "A timely nudge so you don't miss the session",
    },
    {
      num: "4.",
      title: "Exclusive Community:",
      body: "Link to join our private WhatsApp community",
    },
  ],
  button: "APPLY NOW – ₹49",
  footer: "© 2026 TechLearns. All rights reserved. | Terms & Conditions | Privacy Policy",
};

export const SECTION_28_FORM = {
  tag: "₹49 · LIMITED SEATS",
  title: "FILL OUT THE FORM BELOW.",
  submitLabel: "SUBMIT · Limited Seats Available",
};

export const SECTION_29_STICKY_BAR = {
  price: "₹49",
  originalPrice: "₹99",
  button: "APPLY NOW",
};
