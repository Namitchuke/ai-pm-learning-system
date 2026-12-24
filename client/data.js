const K = 'aipm_v2';
const WEEKLY_METRICS = [
    { key: 'cases', label: 'Case studies', target: 2 },
    { key: 'reading', label: 'Chapters read', target: 3 },
    { key: 'mocks', label: 'Interview questions', target: 3 }
];
const ARTIFACTS = [
    { key: 'ship', label: 'AI Resume Optimizer - Shipped' },
    { key: 'prd', label: 'AI Feature PRD (Indian Product)' },
    { key: 'rag', label: 'RAG Domain Assistant' },
    { key: 'tear', label: 'Analytical Teardown - Published' },
    { key: 'resume', label: 'Resume - Finalized' },
    { key: 'linkedin', label: 'LinkedIn - Optimized' }
];
const CORE_SKILLS = [
    { id: 'jtbd', name: 'Jobs-to-be-Done (JTBD)' },
    { id: 'prd', name: 'PRD Writing' },
    { id: 'northstar', name: 'North Star + Guardrail Metrics' },
    { id: 'abtesting', name: 'A/B Testing' },
    { id: 'design', name: 'Product Design Thinking' },
    { id: 'sql', name: 'SQL Fluency' },
    { id: 'cohort', name: 'Cohort Analysis' },
    { id: 'prioritize', name: 'Prioritization Frameworks' }
];
const AI_SKILLS = [
    { id: 'rag', name: 'RAG Architecture' },
    { id: 'aillm', name: 'AI/LLM Literacy' },
    { id: 'eval', name: 'Eval Pipeline Design' },
    { id: 'prompt', name: 'Prompt Engineering' },
    { id: 'agentic', name: 'Agentic Workflow Understanding' },
    { id: 'responsible', name: 'Responsible AI' },
    { id: 'mlops', name: 'MLOps Awareness' },
    { id: 'aicost', name: 'AI Cost/Performance Trade-offs' }
];
const PHASES = [
    {
        name: 'Product foundations and AI basics', weeks: [
            {
                label: 'Week 1', focus: 'Product thinking', items: [
                    { text: 'Complete "Inspired" Chapters 1-20', detail: 'Inspired by Marty Cagan covers how top tech companies build products. Focus on: product discovery vs delivery, the role of PM vs project manager, empowered teams vs feature teams.', done_when: 'You can explain product discovery, the difference between output vs outcome, and why empowered teams matter.' },
                    { text: 'Write JTBD analysis for an Indian app (CRED/PhonePe/Swiggy)', detail: 'Jobs-to-be-Done framework: users "hire" products to get a job done. For example, users don\'t hire CRED for credit card payments - they hire it for "feeling financially smart." Identify the functional, emotional, and social jobs.', done_when: 'A written 1-page JTBD analysis covering: functional job, emotional job, social job, and current alternatives users hire.' },
                    { text: 'Solve 3 product cases from Decode and Conquer', detail: 'Start with "improve product X" type cases. Use a structured framework: clarify → user segments → pain points → solutions → prioritize → metrics. Practice writing, not just thinking.', done_when: '3 cases solved with written structures. Each case has: user segments identified, 3+ solutions, prioritization rationale, and success metrics.' },
                    { text: 'Create GitHub portfolio repository', detail: 'Create a public GitHub repo called "ai-pm-portfolio" or similar. Add a README with sections: About Me, Projects, Case Studies, Skills. This becomes your living portfolio throughout the 24 weeks.', done_when: 'Public GitHub repo created with structured README and at least one initial commit.' }
                ], resources: [
                    { title: 'Know your customers\' "jobs to be done" (Harvard Business Review)', url: 'https://hbr.org/2016/09/know-your-customers-jobs-to-be-done' },
                    { title: 'Jobs-to-be-done theory (Christensen Institute)', url: 'https://www.christenseninstitute.org/theory/jobs-to-be-done/' },
                    { title: 'Decode and Conquer, by Lewis Lin (book)', url: 'https://www.lewis-lin.com/decode-and-conquer' },
                    { title: 'Product teardown: CRED', url: 'https://productmindsetmastery.substack.com/p/product-teardown-cred' },
                    { title: 'How ease of use helped PhonePe grow (YourStory, 2020)', url: 'https://yourstory.com/2020/07/product-roadmap-phonepe-sameer-nigam-rahul-chari' },
                    { title: 'How to answer product design questions (IGotAnOffer)', url: 'https://igotanoffer.com/blogs/product-manager/product-design-questions' }
                ], quiz: [
                    { q: 'What is the core idea of jobs-to-be-done?', options: ['People choose the product with the most features', 'People "hire" a product to make progress in a situation', 'People stay loyal to the brands they grew up with', 'People buy the cheapest product that works'], answer: 1, why: 'The question is what progress someone wants to make. Features, price and brand only matter if they help with that.' },
                    { q: 'In "Inspired", how do empowered teams differ from feature teams?', options: ['They are given a list of features and a deadline', 'They are given problems to solve and choose the solution', 'They have more engineers than other teams', 'They work without a product manager'], answer: 1, why: 'An empowered team owns the outcome. A feature team is judged on shipping what it was told to build.' },
                    { q: 'What should you do first in a product case?', options: ['List as many features as you can', 'Clarify the goal, the users and the limits', 'Sketch the main screen', 'Name the metric you will improve'], answer: 1, why: 'If you skip this, you may solve the wrong problem. Interviewers often leave details out to see if you ask.' },
                    { q: 'Why keep a public portfolio as a new PM?', options: ['It proves you can code as well as an engineer', 'It shows how you think and what you have shipped', 'It replaces the need for a resume', 'Companies ask for one before an interview'], answer: 1, why: 'Anyone can claim product sense. Written cases and working projects let people check.' },
                    { q: 'Which of these is an emotional job of CRED?', options: ['Pay a credit card bill before the due date', 'Feel responsible and rewarded for handling money well', 'See all your cards in one place', 'Get a reminder three days before a bill is due'], answer: 1, why: 'The other three are functional jobs. The emotional job is how the person wants to feel.' }
                ]
            },
            {
                label: 'Week 2', focus: 'Metrics and framing problems', items: [
                    { text: 'Learn North Star, OMTM, Input/Output metrics framework', detail: 'North Star Metric = the ONE metric that best captures the value your product delivers. OMTM (One Metric That Matters) focuses the team. Input metrics are things you control (e.g., emails sent); Output metrics are results (e.g., signups).', done_when: 'You can identify the North Star metric for 3 Indian products and explain why, plus list 2 input and 2 output metrics for each.' },
                    { text: 'Write one-pager: IC → Problem → Flow → Metric for an Indian product', detail: 'IC = Ideal Customer. Pick a real Indian product. Write: Who is the IC? What is their #1 problem? What is the user flow to solve it? What metric proves it\'s solved? This is the PM thinking loop.', done_when: 'A structured one-pager with all 4 sections filled. Specific enough that an engineer could understand the problem.' },
                    { text: 'Solve 3 more product cases (metrics-focused)', detail: 'Focus on "metrics decline" cases: "DAU dropped 10% - what happened?" Use a diagnostic framework: check data quality → segment by user type → check funnel stages → external factors → hypothesize → validate.', done_when: '3 metrics cases solved with written diagnostic trees. Each shows structured thinking, not random guessing.' },
                    { text: 'Map the product development lifecycle end-to-end', detail: 'Understand: Discovery → Definition → Design → Development → Testing → Launch → Measure → Iterate. Know what a PM does at each stage and what artifacts they produce (PRD, spec, user stories, etc.).', done_when: 'A written or diagrammed product lifecycle with PM activities at each stage.' }
                ], resources: [
                    { title: 'The North Star Playbook (Amplitude)', url: 'https://amplitude.com/books/north-star' },
                    { title: 'Choosing your North Star metric (Lenny\'s Newsletter)', url: 'https://www.lennysnewsletter.com/p/choosing-your-north-star-metric' },
                    { title: 'One metric that matters (Lean Analytics)', url: 'https://leananalyticsbook.com/one-metric-that-matters/' },
                    { title: 'Input and output metrics: when to use each (AdRoll)', url: 'https://www.adroll.com/blog/input-vs-output-metrics-when-to-use-each' },
                    { title: 'How to answer metrics questions (IGotAnOffer)', url: 'https://igotanoffer.com/blogs/product-manager/product-metric-interview-questions' },
                    { title: 'Product teardowns by The Product Folks', url: 'https://www.theproductfolks.com/product-teardowns' }
                ], quiz: [
                    { q: 'What is a North Star metric?', options: ['The number the board asks about most often', 'The number that best shows users are getting value', 'The total revenue for the quarter', 'The number of people who installed the app'], answer: 1, why: 'Revenue and installs can grow while users get little value. A North Star should move when users succeed.' },
                    { q: 'Daily active users fell 10% this week. What do you do first?', options: ['Roll back the latest release', 'Check the data is right, then split it by platform, region and user type', 'Send a push notification to inactive users', 'Compare your features with a competitor\'s'], answer: 1, why: 'Many "drops" are tracking errors. If it is real, splitting the number shows you where to look.' },
                    { q: 'What makes something an input metric?', options: ['It appears first in the dashboard', 'Your team can change it directly', 'It is measured every day', 'It is the number investors care about'], answer: 1, why: 'You can add more restaurants (input). You cannot directly add more revenue (output).' }
                ]
            },
            {
                label: 'Week 3', focus: 'AI basics', items: [
                    { text: 'Complete Andrew Ng\'s "AI for Everyone" (Coursera)', detail: 'This 6-hour course covers: what AI can and cannot do, how to spot AI opportunities, how to work with AI teams, and AI strategy. It is NOT a coding course - it is designed for business/product people.', done_when: 'Course completed with certificate. You can explain supervised learning, what training data is, and why AI projects fail.' },
                    { text: 'Understand LLM basics: tokens, context windows, inference, fine-tuning', detail: 'Tokens are word pieces: in English, 1 token is about 0.75 words, and Hindi and other Indian languages often need more tokens for the same text. The context window is how much text the model can take in at once. Current leading models take from a few hundred thousand to a million tokens or more, but answers can get worse when you fill it. Inference means running the model to get an answer. Fine-tuning means training it further on your own examples.', done_when: 'You can explain tokens, context windows, temperature, and the difference between prompting vs fine-tuning to a non-technical person.' },
                    { text: 'Write concept notes on: supervised vs unsupervised, transformers, embeddings', detail: 'Supervised = labeled data (spam/not spam). Unsupervised = finding patterns (clustering). Transformers = the architecture behind GPT/BERT (attention mechanism). Embeddings = converting text to numbers for comparison.', done_when: 'Written notes (1 page) covering each concept with a real-world example for each.' },
                    { text: 'Try an AI assistant on 5 different product tasks', detail: 'Use ChatGPT, Claude or Gemini to (1) write a PRD, (2) analyse user feedback, (3) write SQL queries, (4) summarise competitor research, (5) brainstorm feature ideas. Note what worked well and what did not.', done_when: '5 experiments documented with prompts used, outputs received, and your assessment of quality.' },
                    { text: 'Learn when a model should reason and when it should just answer', detail: 'Reasoning means the model works through the problem before it answers. It does better on maths, code and multi-step analysis, but it is slower and costs more because the thinking is billed as tokens. Most leading models now let you choose how much they reason. Use more for hard analysis, and little or none for summaries, sorting and simple chat.', done_when: 'You can explain the trade-off and choose the right amount of reasoning for 3 different product features.' },
                    { text: 'Compare closed and open-weight models', detail: 'Closed models run on the provider\'s servers and you pay per token: OpenAI (GPT), Anthropic (Claude), Google (Gemini). Open-weight models can be downloaded and run on your own servers: Qwen, DeepSeek, Llama, Mistral, Gemma. Closed usually means less work and the strongest results. Open-weight gives you more control over data, cost and customisation. New versions come out every few months, so check a live comparison site and write the date on your notes.', done_when: 'You have a dated table of 5 models: name, open or closed, price, strengths, and the best use for each.' }
                ], resources: [
                    { title: 'AI for Everyone, by Andrew Ng (Coursera)', url: 'https://www.coursera.org/learn/ai-for-everyone' },
                    { title: 'How language models work, with pictures (3Blue1Brown)', url: 'https://www.3blue1brown.com/lessons/gpt' },
                    { title: 'See how text becomes tokens (OpenAI Tokenizer)', url: 'https://platform.openai.com/tokenizer' },
                    { title: 'Embeddings guide (OpenAI)', url: 'https://developers.openai.com/api/docs/guides/embeddings' },
                    { title: 'How to build AI product sense (Lenny\'s Newsletter)', url: 'https://www.lennysnewsletter.com/p/how-to-build-ai-product-sense' },
                    { title: 'Live comparison of AI models: quality, speed and price (Artificial Analysis)', url: 'https://artificialanalysis.ai/models' },
                    { title: 'Machine Learning Crash Course (Google)', url: 'https://developers.google.com/machine-learning/crash-course' }
                ], quiz: [
                    { q: 'What is a token?', options: ['One full sentence of input', 'A piece of a word that the model reads or writes', 'A password for the model\'s API', 'One request sent to the model'], answer: 1, why: 'In English a token is about three quarters of a word. You pay per token, so length affects cost.' },
                    { q: 'What does the context window limit?', options: ['How many people can use the model at the same time', 'How much text the model can take in at once', 'How long the model remembers you between chats', 'How recent the model\'s knowledge is'], answer: 1, why: 'Your instructions, documents, chat history and the answer all have to fit. A bigger window is not always better, because details can get lost in it.' },
                    { q: 'When does fine-tuning make more sense than a better prompt?', options: ['You are testing an idea for the first time', 'You need the same behaviour thousands of times and prompting still falls short', 'You want the model to know today\'s news', 'You have three good examples'], answer: 1, why: 'Start with prompting, because it is quick to change. For fresh facts, give the model documents (RAG) instead.' },
                    { q: 'Why are embeddings useful?', options: ['They shorten text so it costs less to store', 'They turn text into numbers, so similar meanings can be found', 'They encrypt text so it is safe to share', 'They translate text between languages'], answer: 1, why: 'With embeddings, a search for "refund" can also find "money back".' }
                ]
            },
            {
                label: 'Week 4', focus: 'SQL and RAG basics', items: [
                    { text: 'Complete SQL fundamentals: JOINs, GROUP BY, window functions, CTEs', detail: 'PM-critical SQL: JOINs (combining tables), GROUP BY (aggregating), window functions (ROW_NUMBER, LAG for comparing rows), CTEs (WITH clauses for readable complex queries). Practice on real datasets, not toy examples.', done_when: 'You can write a cohort retention query, a funnel analysis query, and a revenue-by-segment query from scratch.' },
                    { text: 'Write 10 product-grade SQL queries', detail: 'Product-grade = answers real business questions. Examples: "7-day retention by signup cohort," "conversion rate by referral source," "average order value trend by week," "power users vs casual users by activity frequency."', done_when: '10 queries written in a GitHub notebook/file, each with the business question it answers and sample output description.' },
                    { text: 'Understand RAG architecture: embeddings → vector store → retrieval → generation', detail: 'RAG = Retrieval-Augmented Generation. Instead of the LLM making things up, you: (1) convert documents to embeddings, (2) store in a vector database, (3) when user asks a question, find relevant chunks, (4) pass chunks + question to LLM for a grounded answer.', done_when: 'You can draw the RAG pipeline on a whiteboard and explain each component\'s role.' },
                    { text: 'Set up a simple RAG prototype', detail: 'Load a PDF or text file, split it into chunks, turn the chunks into embeddings, store them in Chroma (a vector database that runs on your laptop), then ask it questions. LangChain can connect the pieces. Start small: use your own resume or a product document.', done_when: 'A working Python script that can answer questions about a document using RAG. Code in your portfolio repo.' }
                ], resources: [
                    { title: 'SQLBolt: learn SQL in the browser', url: 'https://sqlbolt.com/' },
                    { title: 'SQL tutorial for analysis (ThoughtSpot, formerly Mode)', url: 'https://www.thoughtspot.com/sql-tutorial' },
                    { title: 'Window functions (PostgreSQL docs)', url: 'https://www.postgresql.org/docs/current/tutorial-window.html' },
                    { title: 'SQL interview questions (DataLemur)', url: 'https://datalemur.com/questions' },
                    { title: 'RAG explained (Pinecone)', url: 'https://www.pinecone.io/learn/retrieval-augmented-generation/' },
                    { title: 'Build a RAG app (LangChain)', url: 'https://docs.langchain.com/oss/python/deepagents/rag' },
                    { title: 'Getting started with Chroma', url: 'https://docs.trychroma.com/docs/overview/getting-started' }
                ], quiz: [
                    { q: 'What does RAG do?', options: ['Trains the model again on your documents every night', 'Finds relevant documents and gives them to the model to answer from', 'Runs several models and picks the best answer', 'Stores past answers so they load faster'], answer: 1, why: 'The model answers from the text you found, so answers can be current and can show their source.' },
                    { q: 'How does a window function differ from GROUP BY?', options: ['It only works on dates', 'It calculates across rows but keeps every row', 'It returns one row for each group', 'It removes duplicate rows'], answer: 1, why: 'GROUP BY folds rows together. A window function adds a value, such as a running total, to each row.' },
                    { q: 'What does the vector database in a RAG system store?', options: ['The model\'s weights', 'Embeddings of your text chunks', 'Every question users have asked', 'The prompts you wrote'], answer: 1, why: 'It finds the chunks whose embeddings are closest to the question. The original text is usually stored next to them.' },
                    { q: 'How would you calculate 7-day retention by signup cohort?', options: ['Count all active users in the last 7 days', 'Join signups to activity, filter by days since signup, group by cohort', 'Divide today\'s users by last week\'s users', 'Sort users by their last login date'], answer: 1, why: 'A cohort is people who signed up together. You need each person\'s signup date and what they did afterwards.' }
                ]
            }
        ]
    },
    {
        name: 'Data, experiments and your first AI product', weeks: [
            {
                label: 'Week 5', focus: 'More SQL, and your first PRD', items: [
                    { text: 'Master CTEs, CASE WHEN, date functions, cohort queries', detail: 'CTEs (Common Table Expressions) make complex queries readable. CASE WHEN = SQL\'s if/else. Date functions = DATEDIFF, DATE_TRUNC for time-based analysis. Combine all three for cohort retention analysis.', done_when: 'You can write a multi-CTE query that calculates weekly cohort retention rates.' },
                    { text: 'Write AI-native PRD for Indian product feature', detail: 'An AI PRD is a normal PRD plus the parts that only AI features need: why this model, what data it needs, how you will test quality (evals), limits on speed and cost, what happens when it is wrong, and bias. Pick a real feature for Swiggy, Zomato or PhonePe.', done_when: 'A complete PRD with all standard sections PLUS AI-specific sections. Reviewable by an engineer.' },
                    { text: 'Create product analytics SQL notebook', detail: 'Build a notebook with 15+ queries organized by category: user acquisition, activation, retention, revenue, referral (pirate metrics). Each query should have a comment explaining the business question.', done_when: 'A structured SQL notebook in your GitHub repo with 15+ queries across all pirate metric categories.' },
                    { text: 'Study 3 competitor AI features', detail: 'Pick 3 AI features in Indian apps (e.g., Swiggy voice search, CRED financial insights, PhonePe smart suggestions). Document: what it does, likely architecture, strengths, weaknesses, how you\'d improve it.', done_when: 'Written analysis of 3 AI features with architecture guesses and improvement suggestions.' }
                ], resources: [
                    { title: 'Examples of PRDs and one-pagers (Lenny\'s Newsletter)', url: 'https://www.lennysnewsletter.com/p/prds-1-pagers-examples' },
                    { title: 'AI PRD template (Product School, asks for an email)', url: 'https://productschool.com/resources/templates/ai-prd' },
                    { title: 'Evals are the new PRD (Braintrust)', url: 'https://www.braintrust.dev/blog/evals-are-the-new-prd' },
                    { title: 'Pirate metrics, AARRR (ProductPlan)', url: 'https://www.productplan.com/glossary/aarrr-framework/' },
                    { title: 'Product teardown: CRED', url: 'https://productmindsetmastery.substack.com/p/product-teardown-cred' },
                    { title: 'SQL interview questions (DataLemur)', url: 'https://datalemur.com/questions' }
                ], quiz: [
                    { q: 'What does an AI PRD add to a normal PRD?', options: ['A list of every prompt the team tried', 'How quality is tested, limits on cost and speed, and what happens when the AI is wrong', 'A longer section on the market', 'The names of the engineers who will train the model'], answer: 1, why: 'AI output varies, so the document must say what is good enough and what users see when it fails.' },
                    { q: 'What does AARRR stand for?', options: ['Acquisition, activation, retention, revenue, referral', 'Awareness, action, results, repeat, reward', 'Audience, adoption, research, review, release', 'Attract, analyse, rank, retain, report'], answer: 0, why: 'These "pirate metrics" follow a user from first hearing about you to telling others.' },
                    { q: 'Why use a CTE (a WITH clause) in SQL?', options: ['It always makes the query run faster', 'It breaks a long query into named steps you can read', 'It saves the result as a new table', 'It is the only way to join three tables'], answer: 1, why: 'CTEs are mainly for people. Speed depends on the database.' }
                ]
            },
            {
                label: 'Week 6', focus: 'A/B tests and prompts', items: [
                    { text: 'Learn A/B testing: hypothesis, significance, sample size, guardrail metrics', detail: 'A/B testing framework: (1) Hypothesis: "If we change X, metric Y will improve by Z%." (2) Statistical significance: p-value < 0.05. (3) Sample size: use a calculator to determine how long to run. (4) Guardrail metrics: things that must NOT get worse.', done_when: 'You can design an A/B test with hypothesis, primary metric, guardrail metrics, sample size calculation, and decision criteria.' },
                    { text: 'Design 2 A/B tests for AI features (Indian context)', detail: 'Example: "Swiggy AI-powered restaurant recommendations: A = current algorithm, B = LLM-reranked results. Primary: order conversion rate. Guardrail: average delivery time must not increase. Run for 2 weeks, need 50K users per variant."', done_when: '2 fully designed A/B tests with all components: hypothesis, variants, metrics, sample size, duration, and decision criteria.' },
                    { text: 'Complete prompt engineering fundamentals', detail: 'Key techniques: (1) System prompts for consistent behavior, (2) Few-shot examples, (3) Chain-of-thought reasoning, (4) Output formatting (JSON, markdown), (5) Temperature control, (6) Guardrails to prevent harmful outputs.', done_when: 'You can write system prompts that consistently produce structured, high-quality outputs for a specific use case.' },
                    { text: 'Build prompt library for 5 PM tasks', detail: 'Create reusable prompts for: (1) User interview synthesis, (2) PRD drafting, (3) Competitive analysis, (4) SQL query generation, (5) Bug report triage. Each prompt should have system prompt + example input/output.', done_when: '5 production-quality prompts saved in your GitHub repo, each with system prompt and example outputs.' }
                ], resources: [
                    { title: 'A/B testing guide (Optimizely)', url: 'https://www.optimizely.com/optimization-glossary/ab-testing/' },
                    { title: 'Sample size calculator (Evan Miller)', url: 'https://www.evanmiller.org/ab-testing/sample-size.html' },
                    { title: 'Guardrail metrics explained (Shopify)', url: 'https://www.shopify.com/blog/guardrail-metrics' },
                    { title: 'Prompt engineering guide (OpenAI)', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
                    { title: 'Prompting best practices (Claude)', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
                    { title: 'Prompt engineering course, free (DeepLearning.AI)', url: 'https://www.deeplearning.ai/courses/chatgpt-prompt-eng' }
                ], quiz: [
                    { q: 'What is a guardrail metric in an A/B test?', options: ['The main number the test tries to improve', 'A number that must not get worse while you improve another', 'The smallest number of users you need', 'The date the test must stop'], answer: 1, why: 'It stops you from shipping a win that quietly hurts something else, such as retention.' },
                    { q: 'Why ask a model to work step by step?', options: ['It makes the answer shorter', 'It tends to make fewer mistakes on problems with several steps', 'It lowers the cost of each request', 'It stops the model from making things up'], answer: 1, why: 'It helps with maths and logic, but uses more tokens. Many current models already do this when you turn on reasoning.' },
                    { q: 'Your test shows conversion up 3% and retention down 5%. What do you do?', options: ['Launch, because the main metric went up', 'Hold the launch and find out why retention fell', 'Launch to half of your users', 'Run the test again until both go up'], answer: 1, why: 'Retention was the guardrail. Running a test again until you like the result is not evidence.' }
                ]
            },
            {
                label: 'Week 7', focus: 'Start your main project', items: [
                    { text: 'Define AI Resume Optimizer: problem, users, architecture', detail: 'The flagship project: an AI tool that takes a resume and a job description, and suggests specific changes. A simple build is a Streamlit page that calls one model API (OpenAI, Claude or Gemini) with a good system prompt and returns structured suggestions.', done_when: 'Written project definition with: target user, core problem, solution approach, tech stack, and MVP scope.' },
                    { text: 'Build the MVP: Streamlit and one model API', detail: 'Streamlit lets you make a web page in Python. Connect it to a model API with a careful system prompt. Input: the resume and the job description. Output: what to change, why, and an example rewrite. An AI coding tool can write most of the code; you decide what it should do and check that it does.', done_when: 'A working Streamlit app that accepts resume + JD and returns AI-powered suggestions. Deployed locally.' },
                    { text: 'Craft system prompt with PM feedback expertise', detail: 'The system prompt is everything. It should: (1) define the AI\'s role as a senior PM resume reviewer, (2) specify output format (sections, bullet points), (3) include examples of good vs bad resume bullets, (4) handle edge cases.', done_when: 'A refined system prompt that consistently produces high-quality, specific resume feedback across different inputs.' },
                    { text: 'Test with 5 different resumes, iterate on quality', detail: 'Get 5 diverse resumes (different experience levels, different industries). Run each through your tool. Evaluate: are suggestions specific? actionable? accurate? Iterate on the system prompt based on failures.', done_when: '5 test runs documented with quality assessment and at least 3 prompt iterations to improve output.' }
                ], resources: [
                    { title: 'Get started with Streamlit', url: 'https://docs.streamlit.io/get-started' },
                    { title: 'Build a simple AI chat app (Streamlit)', url: 'https://docs.streamlit.io/develop/tutorials/chat-and-llm-apps/build-conversational-apps' },
                    { title: 'Developer quickstart (OpenAI)', url: 'https://developers.openai.com/api/docs/quickstart' },
                    { title: 'Start building with Claude (Claude docs)', url: 'https://platform.claude.com/docs/en/home' },
                    { title: 'Prompting best practices (Claude)', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
                    { title: 'Put your app online for free (Streamlit Community Cloud)', url: 'https://streamlit.io/cloud' }
                ], quiz: [
                    { q: 'Why is Streamlit a good choice for this MVP?', options: ['It can handle millions of users without changes', 'You can build a working web page in Python in a day', 'It includes a free language model', 'It turns into a phone app automatically'], answer: 1, why: 'At this stage, speed of learning matters most. You can rebuild it later if people want it.' },
                    { q: 'What makes a system prompt work well?', options: ['As much detail as the context window allows', 'A clear role, the output format, examples, and what to do in odd cases', 'Polite wording and capital letters', 'One short sentence, so the model stays creative'], answer: 1, why: 'The model cannot ask what you meant. Examples and edge cases remove the guesswork.' },
                    { q: 'Why test with five very different resumes?', options: ['Five is enough to prove the tool works', 'Each one can show a weakness the others hide', 'The model learns from each one', 'It makes the demo look fuller'], answer: 1, why: 'A prompt that works for a fresher may fail for someone with 15 years of experience.' }
                ]
            },
            {
                label: 'Week 8', focus: 'Evals: is it good enough?', items: [
                    { text: 'Learn evaluation approaches: deterministic + LLM-as-judge', detail: 'Fixed checks: exact match, contains a keyword, is it valid JSON. LLM-as-judge: a second model scores the output on things like relevance and how specific it is. You need both, and you should compare the judge with your own scores before you trust it.', done_when: 'You can explain 3 deterministic eval methods and design an LLM-as-judge rubric for your resume tool.' },
                    { text: 'Build eval pipeline for Resume Optimizer', detail: 'Create a test suite: 10 resume+JD pairs with expected output criteria. Run your tool, then automatically evaluate: (1) are suggestions specific? (2) do they reference the JD? (3) are they actionable? Score 1-5 on each dimension.', done_when: 'A Python script that runs your tool on 10 test cases and produces a quality scorecard.' },
                    { text: 'Integrate LangSmith or Langfuse for observability', detail: 'LangSmith/Langfuse track every LLM call: input, output, latency, cost, feedback scores. Essential for understanding what\'s working and what\'s failing in production.', done_when: 'Your Streamlit app connected to LangSmith/Langfuse with traces visible in the dashboard.' },
                    { text: 'Write case study draft with metrics', detail: 'Start your portfolio case study: Problem → Solution → Architecture → Results. Even at MVP stage, document: number of test runs, average quality score, latency, cost per request, user feedback themes.', done_when: 'A 1-2 page case study draft in your GitHub repo covering problem, solution, architecture, and early metrics.' },
                    { text: 'Understand Hallucinations & Biases in LLMs', detail: 'Hallucinations = the model confidently outputs false information. Biases = systematic unfairness from training data (gender, racial, cultural). As a PM, learn detection strategies: (1) fact-checking pipelines, (2) grounding with RAG, (3) confidence scoring, (4) bias audits on model outputs across demographics.', done_when: 'You can explain 3 techniques to reduce hallucinations and design a bias audit checklist for an AI feature.' },
                    { text: 'Define Metrics for Data Coverage & Quality', detail: 'Critical PM skill: measuring whether your training/eval data is good enough. Key metrics: coverage (% of use cases represented), freshness (last updated), label accuracy (inter-annotator agreement), distribution balance (are minority cases represented?), completeness (missing fields ratio).', done_when: 'A data quality scorecard template with 5+ metrics that you could use to evaluate any AI project\'s dataset.' }
                ], resources: [
                    { title: 'A PM\'s complete guide to evals (Lenny\'s Newsletter)', url: 'https://www.lennysnewsletter.com/p/beyond-vibe-checks-a-pms-complete' },
                    { title: 'Your AI product needs evals (Hamel Husain)', url: 'https://hamel.dev/blog/posts/evals/' },
                    { title: 'Define success and build evals (Claude docs)', url: 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests' },
                    { title: 'Langfuse: open source tracing for AI apps', url: 'https://langfuse.com' },
                    { title: 'LangSmith: tracing and evals', url: 'https://smith.langchain.com' },
                    { title: 'Building and evaluating advanced RAG, free course (DeepLearning.AI)', url: 'https://www.deeplearning.ai/courses/building-evaluating-advanced-rag' }
                ], quiz: [
                    { q: 'Why use both fixed checks and an LLM as judge?', options: ['The judge checks that the fixed checks are right', 'Fixed checks catch format errors, and the judge scores quality', 'Two scores always give a higher average', 'Fixed checks are only needed before launch'], answer: 1, why: 'Code can tell if the JSON is valid. It cannot tell if the advice is useful.' },
                    { q: 'What does a tool like LangSmith or Langfuse show you?', options: ['Which model your competitors use', 'The input, output, cost and time of each model call', 'How to rewrite your prompt', 'Which users will leave next month'], answer: 1, why: 'When a user says "it gave me nonsense", you can open that exact call and see why.' },
                    { q: 'Your tool scores 3 out of 5 for "actionable". What next?', options: ['Switch to the most expensive model', 'Read the low-scoring answers, find the pattern, then change the prompt', 'Remove that score from the rubric', 'Launch, since 3 is above the middle'], answer: 1, why: 'Look at the failures first. The fix might be one missing instruction.' }
                ]
            }
        ]
    },
    {
        name: 'RAG, evals and your portfolio', weeks: [
            {
                label: 'Week 9', focus: 'Build a RAG assistant', items: [
                    { text: 'Build domain-specific RAG assistant (healthcare/fintech/edtech)', detail: 'Pick a domain relevant to Indian companies you want to work at. Example: a fintech RAG that answers questions about RBI regulations, or an edtech RAG that helps students find the right course based on career goals.', done_when: 'A working RAG assistant that can answer domain-specific questions with cited sources. Code in your portfolio repo.' },
                    { text: 'Implement chunking strategies and evaluate retrieval quality', detail: 'Chunking = how you split documents. Options: fixed-size (500 tokens), semantic (by paragraph/section), recursive character splitting. Test each: which retrieves the most relevant chunks? Measure the retrieval recall metric.', done_when: 'Tested 2-3 chunking strategies, measured retrieval quality, and documented which works best for your domain.' },
                    { text: 'Add metadata filtering and hybrid search', detail: 'Metadata filtering: tag chunks with source, date and category, then filter when you search (for example, "only RBI circulars from the last 12 months"). Hybrid search: combine search by meaning with keyword search (BM25) for better results.', done_when: 'Your RAG assistant supports metadata filtering and hybrid search. Documented improvement in retrieval quality.' },
                    { text: 'Document architecture decisions', detail: 'Write up: why this domain, chunking choice, embedding model, vector DB, retrieval strategy, generation prompt. Include what didn\'t work and why. This is your PM-builder artifact.', done_when: 'Architecture document in your GitHub repo covering all design decisions with rationale.' }
                ], resources: [
                    { title: 'Build a RAG app (LangChain)', url: 'https://docs.langchain.com/oss/python/deepagents/rag' },
                    { title: 'Chunking strategies compared (Pinecone)', url: 'https://www.pinecone.io/learn/chunking-strategies/' },
                    { title: 'Hybrid search explained (Weaviate)', url: 'https://weaviate.io/blog/hybrid-search-explained' },
                    { title: 'Text splitters (LangChain)', url: 'https://docs.langchain.com/oss/python/integrations/splitters' },
                    { title: 'What a vector database is (Pinecone)', url: 'https://www.pinecone.io/learn/vector-database/' },
                    { title: 'RBI notifications, a good source for a fintech assistant', url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx' }
                ], quiz: [
                    { q: 'Why does chunk size matter in RAG?', options: ['Bigger chunks are always more accurate', 'Too big brings in unrelated text, too small loses the meaning', 'Smaller chunks are always cheaper', 'It only changes how much disk you use'], answer: 1, why: 'There is no best size for everything. Test two or three on your own documents.' },
                    { q: 'What does hybrid search combine?', options: ['Two different language models', 'Search by meaning and search by exact words', 'A database and a spreadsheet', 'Search results from two websites'], answer: 1, why: 'Meaning finds "money back" for "refund". Exact words find codes such as "Section 80C".' },
                    { q: 'Your RAG system returns the wrong chunks. Where do you look first?', options: ['The wording of the final answer', 'How text is split and searched, and whether filters would help', 'The colour and layout of the page', 'The size of the language model'], answer: 1, why: 'If the right text never reaches the model, a better model will not fix it.' }
                ]
            },
            {
                label: 'Week 10', focus: 'Put your project online', items: [
                    { text: 'Deploy flagship to Streamlit Cloud or Vercel', detail: 'Streamlit Cloud is free for public apps. Push your code to GitHub, connect to Streamlit Cloud, and deploy. Now anyone can use your tool via a URL. This is the "shipped" milestone for your resume.', done_when: 'Your AI Resume Optimizer is live at a public URL that anyone can access.' },
                    { text: 'Add structured feedback collection', detail: 'Add a simple feedback mechanism: after each suggestion, users can rate it (helpful/not helpful) or leave a text comment. Store feedback in a simple backend (Google Sheets API, Supabase, or even a JSON file).', done_when: 'Users can submit feedback on suggestions, and you can view aggregated feedback data.' },
                    { text: 'Push to 10+ real users', detail: 'Share with friends, college groups, PM communities. Ask them to actually use it for their resumes. Track: how many used it, completion rate, feedback scores.', done_when: '10+ real users have used the tool. Usage data and feedback collected.' },
                    { text: 'Iterate based on feedback', detail: 'Review all feedback. Identify top 3 issues. Fix them. This iteration cycle (ship → feedback → improve) is exactly what PMs do. Document the before/after.', done_when: 'At least 3 improvements made based on real user feedback, documented with before/after examples.' }
                ], resources: [
                    { title: 'Put your app online for free (Streamlit Community Cloud)', url: 'https://streamlit.io/cloud' },
                    { title: 'Vercel: free hosting for web apps', url: 'https://vercel.com' },
                    { title: 'Use Google Sheets to store feedback (Google)', url: 'https://developers.google.com/workspace/sheets/api/quickstart/python' },
                    { title: 'Supabase: a free database for small projects', url: 'https://supabase.com' },
                    { title: 'How people got their first 10, 100 and 1,000 customers (Indie Hackers)', url: 'https://www.indiehackers.com/post/indie-hackers-share-how-they-got-their-first-10-100-and-1-000-customers-620ce768ba' },
                    { title: 'How to collect user feedback (Contentsquare)', url: 'https://contentsquare.com/guides/user-feedback/' }
                ], quiz: [
                    { q: 'Why put your project on a public link?', options: ['It makes the code run faster', 'Real people can use it, and you learn from what they do', 'Recruiters only accept live links', 'It protects your idea from being copied'], answer: 1, why: '"I shipped this and 10 people used it" says more than "it works on my laptop".' },
                    { q: 'Your first 10 users give mixed feedback. What does it mean?', options: ['The idea has failed', 'It is normal, and it shows you what to fix first', 'You asked the wrong 10 people', 'You should add more features'], answer: 1, why: 'Look for the same complaint from different people and start there.' },
                    { q: 'Which feedback question helps you most?', options: ['Do you like the tool?', 'What did you do with the suggestion, and why?', 'Would you pay for this one day?', 'Is the design nice?'], answer: 1, why: 'What people did is better evidence than what they say they might do.' }
                ]
            },
            {
                label: 'Week 11', focus: 'Advanced prompts and evals', items: [
                    { text: 'Study advanced techniques: function calling, structured outputs, multi-turn', detail: 'Function calling: the LLM can call predefined functions (e.g., search_database, send_email). Structured outputs: force JSON schema compliance. Multi-turn: managing conversation history and context.', done_when: 'You can implement function calling in your tool and get consistently structured JSON outputs.' },
                    { text: 'Build custom eval rubric for your flagship', detail: 'Create a detailed rubric: (1) Relevance to JD (1-5), (2) Specificity of suggestions (1-5), (3) Actionability (1-5), (4) Tone appropriateness (1-5), (5) Format compliance (pass/fail). Run on 20+ test cases.', done_when: 'A formal eval rubric with 5+ dimensions, tested on 20+ cases, with aggregate scores calculated.' },
                    { text: 'Compare a large, a small and an open-weight model', detail: 'Run the same 10 test cases on three models, for example a provider\'s top model, its cheaper small model, and one open-weight model. Compare quality, speed and cost in a table, and write down the date and the exact model names. This makes a strong interview talking point.', done_when: 'A model comparison document with quality, latency, and cost data across 3+ models.' },
                    { text: 'Document cost and latency analysis', detail: 'Work out the cost per request (tokens times price, for input and output), the average response time, and the monthly cost at 100, 1,000 and 10,000 users a day. Take prices from the provider\'s live pricing page, because they change often.', done_when: 'A cost/latency analysis document with projections at different scales. Included in your case study.' }
                ], resources: [
                    { title: 'Function calling (OpenAI)', url: 'https://developers.openai.com/api/docs/guides/function-calling' },
                    { title: 'Structured outputs (OpenAI)', url: 'https://developers.openai.com/api/docs/guides/structured-outputs' },
                    { title: 'Live comparison of AI models: quality, speed and price (Artificial Analysis)', url: 'https://artificialanalysis.ai/models' },
                    { title: 'Current OpenAI prices', url: 'https://developers.openai.com/api/docs/pricing' },
                    { title: 'Current Claude prices', url: 'https://platform.claude.com/docs/en/about-claude/pricing' },
                    { title: 'Common questions about AI evals (Hamel Husain)', url: 'https://hamel.dev/blog/posts/evals-faq/' },
                    { title: 'DeepEval: open source eval framework', url: 'https://deepeval.com/' }
                ], quiz: [
                    { q: 'What does function calling (tool use) let a model do?', options: ['Run any program on your server by itself', 'Ask your code to run a function, with the details filled in', 'Call other people on the phone', 'Write new functions into your codebase'], answer: 1, why: 'The model only asks. Your code decides whether to run it, which is where you put your checks.' },
                    { q: 'A large model scores 4.2 and a small one 3.8, at a tenth of the cost. Which do you use?', options: ['Always the large one, because quality comes first', 'It depends on the use, so show the trade-off with numbers', 'Always the small one, because cost comes first', 'Neither, because both are below 5'], answer: 1, why: 'For a free tool, 3.8 may be fine. For medical advice it may not. Say what would change your mind.' },
                    { q: 'Why ask for structured output, such as JSON with fixed fields?', options: ['It makes the facts more accurate', 'It lets the model use more tokens', 'Your product can read each field without guessing', 'It hides the prompt from users'], answer: 2, why: 'It fixes the shape of the answer, not whether it is true. You still need to check the content.' }
                ]
            },
            {
                label: 'Week 12', focus: 'Build your portfolio', items: [
                    { text: 'Finalize case study with quantified impact', detail: 'Update your case study with final metrics: total users, satisfaction scores, improvement iterations, cost analysis, model comparison results. Frame every number as a business impact.', done_when: 'Complete case study published in your GitHub repo with all metrics updated to latest numbers.' },
                    { text: 'Record 2-minute demo walkthrough', detail: 'Record: (1) paste a resume, (2) paste a JD, (3) get AI suggestions, (4) show the quality. Use Loom or OBS. Practice narrating the demo - what you built, why, and the results.', done_when: 'A polished 2-minute demo video uploaded and shareable via link.' },
                    { text: 'Ensure GitHub repo is clean and documented', detail: 'README should cover: what it is, how to use it, architecture, key decisions, results. Code should be clean with comments. Remove any API keys or secrets.', done_when: 'GitHub repo has a comprehensive README, clean code, no secrets, and is publicly accessible.' },
                    { text: 'Practice presenting the project in 5 minutes', detail: 'Simulate an interview: "Tell me about a product you built." Structure: Problem → Solution → How I Built It → What I Learned → Results. Practice 5 times until it flows naturally.', done_when: 'You can present your project confidently in under 5 minutes without reading notes.' }
                ], resources: [
                    { title: 'Growth.Design case studies, to see how to tell a story', url: 'https://growth.design/case-studies' },
                    { title: 'How to write a good README', url: 'https://www.makeareadme.com' },
                    { title: 'Loom: record your screen', url: 'https://www.loom.com' },
                    { title: 'OBS Studio: free screen recorder', url: 'https://obsproject.com' },
                    { title: 'GitHub profile README ideas', url: 'https://github.com/abhisheknaiidu/awesome-github-profile-readme' }
                ], quiz: [
                    { q: 'Which part of a case study matters most?', options: ['The full list of tools you used', 'What changed for users, with a number', 'How long the project took', 'How polished the design is'], answer: 1, why: 'Start with the problem and the result. Tools come later, for people who want detail.' },
                    { q: 'What should a two-minute demo show?', options: ['A tour of the code', 'The problem, then the product solving it', 'Every setting and menu', 'Your background and education'], answer: 1, why: 'Viewers decide quickly. Show someone getting value in the first 30 seconds.' },
                    { q: 'You find an API key in your public repo. What do you do first?', options: ['Delete the file and commit again', 'Make the repo private for a day', 'Rename the variable that holds it', 'Cancel the key and create a new one'], answer: 3, why: 'The key stays in the git history even after you delete the file. Assume someone has already copied it.' }
                ]
            }
        ]
    },
    {
        name: 'Agents, safety and building in public', weeks: [
            {
                label: 'Week 13', focus: 'AI agents', items: [
                    { text: 'Understand multi-step reasoning, tool use, API orchestration', detail: 'In an agent, the model plans, uses tools, looks at the result and decides what to do next. Learn the main ideas: planning, tool calls, memory, stopping rules, and MCP (Model Context Protocol), an open standard for connecting models to tools and data.', done_when: 'You can explain the difference between a chatbot and an AI agent with 3 real-world use cases.' },
                    { text: 'Learn the common agent patterns', detail: 'Start with the simple ones: a fixed chain of steps, a router that picks a path, and steps that run in parallel. Then a full agent that loops until it is done. LangGraph lets you draw these as a graph of steps and decisions. Use the simplest pattern that works.', done_when: 'You can draw an agent graph for a research assistant use case.' },
                    { text: 'Build a simple agent with LangGraph or n8n', detail: 'Build a minimal agent: user question → decide if web search needed → search → summarize → return answer.', done_when: 'Working agent code saved in your repo.' },
                    { text: 'Document agent prototype with architecture', detail: 'README with: what it does, architecture diagram, tools used, when it loops vs stops.', done_when: 'Agent code + README with architecture diagram in portfolio repo.' }
                ], resources: [
                    { title: 'Building effective agents (Anthropic)', url: 'https://www.anthropic.com/research/building-effective-agents' },
                    { title: 'What agentic AI is (IBM)', url: 'https://www.ibm.com/think/topics/agentic-ai' },
                    { title: 'What the Model Context Protocol is', url: 'https://modelcontextprotocol.io/docs/getting-started/intro' },
                    { title: 'LangGraph quickstart', url: 'https://docs.langchain.com/oss/python/langgraph/quickstart' },
                    { title: 'n8n: visual workflow builder', url: 'https://n8n.io' },
                    { title: 'AI Agents Course, free (Hugging Face)', url: 'https://huggingface.co/learn/agents-course/unit0/introduction' }
                ], quiz: [
                    { q: 'What makes an AI system an agent?', options: ['It answers questions in a chat window', 'It chooses its next step and uses tools until the goal is met', 'It uses the largest model available', 'It runs on a schedule'], answer: 1, why: 'A fixed series of prompts is a workflow. In an agent, the model decides what to do next.' },
                    { q: 'What is a conditional edge in LangGraph?', options: ['A step that always runs last', 'A path that is chosen based on the result so far', 'A limit on how many tokens to use', 'A link to an outside database'], answer: 1, why: 'For example: if the search found nothing, search again; if not, write the answer.' },
                    { q: 'What is a big risk with agents?', options: ['They cannot use more than one tool', 'They can loop or take wrong actions unless you set limits', 'They only work in English', 'They forget the goal after one step'], answer: 1, why: 'Set a maximum number of steps, limit what each tool can do, and ask a person before anything that cannot be undone.' },
                    { q: 'When is a tool like n8n a good choice?', options: ['You need to train your own model', 'You want to connect apps and models with little code', 'You need a database for embeddings', 'You want to test two designs with users'], answer: 1, why: 'It is a visual workflow builder. It is quick for prototypes and internal tools.' }
                ]
            },
            {
                label: 'Week 14', focus: 'Images, audio and video', items: [
                    { text: 'Understand how AI makes images, video and audio', detail: 'Diffusion models start from noise and clean it up step by step until an image appears. Many image and video tools use this idea, often together with transformers. Older GANs set two models against each other. Look at what today\'s leading tools can and cannot do.', done_when: 'You can explain the difference between a Transformer and a Diffusion model to a designer.' },
                    { text: 'Design a Multi-Modal feature for an Indian App', detail: 'Multi-modal means accepting/generating text, images, and audio natively. Example: A Swiggy feature where users upload a photo of their fridge and get a recipe + Instamart cart of missing items.', done_when: 'A short PRD for a multi-modal feature with the user flow, the kinds of model it needs (vision, speech, image), and limits on speed and cost.' },
                    { text: 'Build a prototype that sees or hears', detail: 'Use any model API that accepts images, or a speech-to-text model such as Whisper. Example: a script that takes a photo of a wireframe and writes the HTML and CSS.', done_when: 'A working prototype that processes images or audio, with code saved to your portfolio repo.' },
                    { text: 'Analyze cost and latency for multi-modal generation', detail: 'Image and video generation are drastically more expensive and slower than text. Calculate the unit economics of your multi-modal feature prototype at scale.', done_when: 'Unit economics table added to your PRD (Cost per 1k images, Time to First Token vs Time to Return Image).' }
                ], resources: [
                    { title: 'How AI image generators work (Computerphile video)', url: 'https://www.youtube.com/watch?v=1CIpzeNxIhU' },
                    { title: 'Stable Diffusion, illustrated', url: 'https://jalammar.github.io/illustrated-stable-diffusion/' },
                    { title: 'Images and vision guide (OpenAI)', url: 'https://developers.openai.com/api/docs/guides/images-vision' },
                    { title: 'Whisper speech-to-text (OpenAI)', url: 'https://openai.com/index/whisper/' },
                    { title: 'Live comparison of AI models: quality, speed and price (Artificial Analysis)', url: 'https://artificialanalysis.ai/models' }
                ], quiz: [
                    { q: 'How does a diffusion model make an image?', options: ['It searches the web and joins pictures together', 'It starts with noise and cleans it up step by step', 'It draws shapes from a fixed library', 'It copies the closest image it was trained on'], answer: 1, why: 'It learned to remove noise from many images, so it can turn pure noise into something new.' },
                    { q: 'What does multi-modal mean?', options: ['It runs on more than one server', 'It works with more than one kind of data, such as text, images and audio', 'It was built by more than one company', 'It works on both phones and laptops'], answer: 1, why: 'A user could send a photo and a voice note, and get text back.' },
                    { q: 'What usually limits an image or video feature the most?', options: ['Users do not like images', 'It costs more and takes longer than text', 'Screens are too small', 'Models can only make one image a day'], answer: 1, why: 'Work out the cost per image and the wait before you design the feature.' }
                ]
            },
            {
                label: 'Week 15', focus: 'Safety and guardrails', items: [
                    { text: 'Learn AI Safety, PII Handling, and Jailbreaks', detail: 'Learn what prompt injection is (text that tricks the AI into following someone else\'s instructions), what a jailbreak is, and how personal data leaks. Learn to remove personal data before sending it to an outside API. In India, the DPDP Act sets the rules for personal data. Its Rules came out in November 2025, and most company duties apply from May 2027.', done_when: 'You can define prompt injection and write a strategy for handling PII in a healthcare/fintech AI app.' },
                    { text: 'Design a Guardrail System', detail: 'Guardrails intercept inputs and outputs. Input guardrail: "Is this query trying to hack the system?" Output guardrail: "Does this response contain hate speech or competitors\' names?"', done_when: 'Designed a 2-layer guardrail architecture for a customer support bot.' },
                    { text: 'Define a Human-in-the-Loop (HITL) Workflow', detail: 'AI is rarely 100% accurate. HITL means a human reviews the AI output before it impacts the user. Determine the threshold: e.g., if AI confidence < 80%, route to human agent.', done_when: 'Process flow diagram showing when the AI acts autonomously vs when a human must approve.' },
                    { text: 'Implement an open-source guardrail', detail: 'Use a library such as NeMo Guardrails or a safety model such as Llama Guard to check what goes into one of your prototypes.', done_when: 'Working Python script demonstrating an input successfully blocked by an AI guardrail.' }
                ], resources: [
                    { title: 'Top 10 risks for AI apps (OWASP)', url: 'https://genai.owasp.org/llm-top-10/' },
                    { title: 'Human in the loop explained (IBM)', url: 'https://www.ibm.com/think/topics/human-in-the-loop' },
                    { title: 'India\'s DPDP Rules, 2025: government summary (PDF)', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf' },
                    { title: 'NeMo Guardrails (NVIDIA)', url: 'https://github.com/NVIDIA/NeMo-Guardrails' },
                    { title: 'Llama Guard safety model (Hugging Face)', url: 'https://huggingface.co/meta-llama/Llama-Guard-4-12B' },
                    { title: 'Presidio: find and remove personal data', url: 'https://data-privacy-stack.github.io/presidio/' }
                ], quiz: [
                    { q: 'What is prompt injection?', options: ['Adding more examples to a prompt', 'Text that tricks the AI into following someone else\'s instructions', 'Sending the same prompt many times', 'Saving a prompt in the database'], answer: 1, why: 'It can hide in a web page, an email or a document the AI reads, not only in what the user types.' },
                    { q: 'When do you need a human in the loop?', options: ['When you want to slow the product down', 'When a mistake would be costly or hard to undo', 'When the model is too expensive', 'When users ask for it'], answer: 1, why: 'Let the AI handle low-risk cases and send the rest to a person, with the context they need.' },
                    { q: 'Your app sends bank details to an outside AI API. What must you do?', options: ['Nothing, because the API uses encryption', 'Remove or mask personal data you do not need to send, and get consent', 'Ask the model not to remember it', 'Send it late at night, when traffic is low'], answer: 1, why: 'Sharing less data means less can leak. India\'s DPDP Act also expects clear consent and a stated purpose.' }
                ]
            },
            {
                label: 'Week 16', focus: 'Build in public', items: [
                    { text: 'Share 2 or 3 posts on LinkedIn or X', detail: 'Post: architectural decisions, failures, cost/latency trade-offs. Be specific.', done_when: '2-3 posts with actual technical/product content.' },
                    { text: 'Show real data: cost, latency, quality trade-offs', detail: 'Example: "The small model costs a tenth of the large one per resume. Quality dropped from 4.2 to 3.9 out of 5, so we switched." Use your own measured numbers. This shows how you think as a product manager.', done_when: '1+ post showing real project data.' },
                    { text: 'Tag relevant Indian tech leaders', detail: 'Tag heads of product at Swiggy/Zomato/CRED, PM influencers. Genuinely relevant.', done_when: 'Posts with relevant tags, 1+ tagged person engaged.' },
                    { text: 'Get meaningful engagement', detail: 'Respond to every comment. Cross-post in PM communities.', done_when: '20+ engagements, 3+ from product/tech roles.' }
                ], resources: [
                    { title: 'What the first 90 days of building in public are for (Indie Hackers)', url: 'https://www.indiehackers.com/post/the-first-90-days-of-building-in-public-arent-about-growth-here-s-what-they-re-actually-for-7qpdJobTCrpOCVrO4rZd' },
                    { title: 'GrowthX community', url: 'https://growthx.club' },
                    { title: 'The Product Folks community', url: 'https://www.theproductfolks.com' }
                ], quiz: [
                    { q: 'Which post shows product thinking best?', options: ['"Excited to share that I built an AI tool!"', '"The small model cost a tenth as much and scored 3.9 instead of 4.2, so we switched"', '"AI will change everything. Agree?"', '"Here are 50 prompts every PM needs"'], answer: 1, why: 'It has a decision, a number and a reason that others can question.' },
                    { q: 'What do you gain from building in public?', options: ['You are sure to get a job offer', 'People see how you work, and you get feedback early', 'You no longer need a resume', 'You own the idea legally'], answer: 1, why: 'It is evidence of how you think over time. It helps, but it does not guarantee anything.' },
                    { q: 'Before you post numbers from a work project, what do you check?', options: ['That your employer allows you to share them', 'That the post is under 100 words', 'That a competitor has posted theirs', 'That the numbers look impressive'], answer: 0, why: 'Use your own projects if you are not sure. Sharing private data can cost you your job.' }
                ]
            }
        ]
    },
    {
        name: 'Resume, LinkedIn and interviews', weeks: [
            {
                label: 'Week 17', focus: 'Your resume', items: [
                    { text: 'Parse-proof, reverse-chronological format', detail: 'ATS-friendly: no tables, no columns. Sections: Contact → Skills → Experience → Projects → Education.', done_when: 'Resume passes ATS parsing test (jobscan.co).' },
                    { text: 'Core Skills block: Python, SQL, RAG, Prompt Eng, A/B Testing, Evals', detail: 'Only list skills you can defend in an interview.', done_when: 'Skills section with verified, demonstrable skills.' },
                    { text: 'Every bullet: Action + Tool + Quantified Outcome', detail: 'Weak: "Built resume tool." Strong: "Shipped an AI resume tool (Streamlit and a model API) to 50 users, rated 4.2 out of 5." Use your real numbers.', done_when: 'Every bullet follows Action + Tool + Impact format.' },
                    { text: 'Get resume reviewed by 1 PM/mentor', detail: 'Someone who has hired PMs, not a friend.', done_when: 'Resume reviewed, 2+ changes made based on feedback.' }
                ], resources: [
                    { title: 'Jobscan: check your resume against a job advert', url: 'https://www.jobscan.co' },
                    { title: 'Resume Worded: free resume feedback', url: 'https://resumeworded.com' },
                    { title: 'Novoresume: simple templates', url: 'https://novoresume.com' },
                    { title: 'Decode and Conquer, by Lewis Lin (book)', url: 'https://www.lewis-lin.com/decode-and-conquer' }
                ], quiz: [
                    { q: 'Which resume bullet is strongest?', options: ['"Responsible for an AI resume tool"', '"Shipped a resume tool to 50 users and raised its rating from 3.4 to 4.2"', '"Used Python, SQL, RAG and LangChain"', '"Passionate about AI and product"'], answer: 1, why: 'It says what you did, for how many people, and what changed.' },
                    { q: 'Why keep the layout simple?', options: ['Colour is not allowed on resumes', 'Hiring software and busy recruiters can both read it', 'Simple resumes are always one page', 'Recruiters print every resume'], answer: 1, why: 'Tables, columns and graphics can be read in the wrong order or dropped.' },
                    { q: 'Which skills belong on your resume?', options: ['Every tool you have opened once', 'All the keywords in the job advert', 'The ones you can discuss in detail in an interview', 'Only soft skills, because tools change'], answer: 2, why: 'Anything on the page can become a question. One weak answer makes the rest look doubtful.' }
                ]
            },
            {
                label: 'Week 18', focus: 'Your LinkedIn', items: [
                    { text: '"Aspiring AI PM" headline with achievement + skills', detail: 'Format: "Aspiring AI PM | Shipped AI Resume Optimizer, 50+ Users | SQL, RAG, Prompt Engineering"', done_when: 'Headline updated with aspiration + achievement + skills.' },
                    { text: 'Portfolio links in Featured section', detail: 'Add: case study, demo video, teardown, GitHub repo.', done_when: '4 items in Featured with descriptions.' },
                    { text: 'Endorsements for key skills', detail: 'Ask 5 connections to endorse SQL, Python, Product Management.', done_when: '5+ endorsements for top 3 skills.' },
                    { text: 'Optimized About section with keywords', detail: '3-4 sentences + keywords: product management, AI, data analysis, SQL.', done_when: 'Full profile optimized with keywords and project highlights.' }
                ], resources: [
                    { title: 'LinkedIn SEO (Buffer)', url: 'https://buffer.com/resources/linkedin-seo/' },
                    { title: 'LinkedIn headline examples (Jobscan)', url: 'https://www.jobscan.co/blog/linkedin-headline-examples/' }
                ], quiz: [
                    { q: 'What makes a good LinkedIn headline?', options: ['A quote that inspires you', 'The role you want, one thing you shipped, and your main skills', '"Looking for opportunities"', 'Your current job title only'], answer: 1, why: 'It appears next to your name in every search and comment, so it has to say something useful alone.' },
                    { q: 'What should you put in the Featured section?', options: ['Certificates from short courses', 'Posts that got the most likes', 'Your case study, demo and live project', 'Articles by other people'], answer: 2, why: 'Visitors see it before your work history. Let them see your work first.' },
                    { q: 'Which connection request is most likely to be accepted?', options: ['A blank request', 'A request for a job', 'A long summary of your career', 'A short note about something specific they did'], answer: 3, why: 'Show that you know who they are. Ask for something later, once you have talked.' }
                ]
            },
            {
                label: 'Week 19', focus: 'Interviews: product sense', items: [
                    { text: 'Practice AI-specific scenarios', detail: '"AI code generator gets 40% thumbs-down. 2 months, 5 engineers. What do you do?" Practice constraint curveballs.', done_when: '5+ AI-specific cases practiced, can handle curveballs.' },
                    { text: 'Master constraint curveballs', detail: 'Interviewers change constraints mid-answer. Practice adapting on the fly.', done_when: 'Can adjust solutions smoothly when constraints change.' },
                    { text: 'Complete 5+ mock interviews', detail: 'Use Aced (formerly Exponent), Pramp, or friends. Write your own feedback after each one.', done_when: '5+ mocks with written feedback.' },
                    { text: 'Case notebook at 25+ solved', detail: 'Organize by type: improve product, design feature, metrics decline, strategy.', done_when: '25+ cases organized by type.' }
                ], resources: [
                    { title: 'PM interview questions from Indian companies (NextLeap)', url: 'https://nextleap.app/interview-preparation/product-management/questions' },
                    { title: 'How to answer product design questions (IGotAnOffer)', url: 'https://igotanoffer.com/blogs/product-manager/product-design-questions' },
                    { title: 'PM Exercises: questions and answers', url: 'https://www.productmanagementexercises.com' },
                    { title: 'Pramp: free practice with other people', url: 'https://www.pramp.com' },
                    { title: 'PM interview questions (Aced, formerly Exponent)', url: 'https://www.aced.io/questions' },
                    { title: 'LiftoffPM (YouTube)', url: 'https://www.youtube.com/@LiftoffPM' }
                ], quiz: [
                    { q: '40% of users give an AI feature a thumbs-down. What do you do first?', options: ['Switch to a newer model', 'Read those answers and sort them by what went wrong', 'Remove the thumbs-down button', 'Add a message saying AI can make mistakes'], answer: 1, why: 'Wrong, slow, too long and badly formatted answers each need a different fix.' },
                    { q: 'The interviewer cuts your budget in half. What is the best reply?', options: ['Explain why the project is now impossible', 'Say what you would keep, what you would drop, and why', 'Ask for the budget back', 'Keep the plan and work faster'], answer: 1, why: 'They are testing how you choose. Go back to the goal and keep what helps it most.' },
                    { q: 'You realise your answer is going the wrong way. What do you do?', options: ['Say so, explain what changed your mind, and correct it', 'Keep going so you look confident', 'Start again without explaining', 'Ask for a different question'], answer: 0, why: 'Changing your mind for a good reason is what the job is like. Explain it out loud.' }
                ]
            },
            {
                label: 'Week 20', focus: 'Interviews: estimates and stories', items: [
                    { text: 'Indian-context guesstimates', detail: '"How many ATMs in India?" "Bengaluru daily food delivery volume?" Top-down: population → segment → frequency.', done_when: 'Can solve any guesstimate in 3-4 minutes with clear structure.' },
                    { text: 'Write 4-6 STAR stories anchored in AI projects', detail: 'STAR for: shipping, technical challenge, user feedback iteration, trade-off, constraints, failure+recovery.', done_when: '6 written STAR stories, 150-200 words each.' },
                    { text: 'Practice out-loud mathematical reasoning', detail: 'Narrate every step. Interviewers care about HOW you think.', done_when: 'Can perform guesstimates aloud without long silences.' },
                    { text: 'Complete 5+ guesstimates with written structures', detail: 'Question → Approach → Assumptions → Calculation → Sanity Check → Answer.', done_when: '5+ written guesstimates in prep notebook.' }
                ], resources: [
                    { title: 'Estimation questions: method and examples (IGotAnOffer)', url: 'https://igotanoffer.com/blogs/product-manager/estimation-interview-questions' },
                    { title: 'The STAR method (The Muse)', url: 'https://www.themuse.com/advice/star-interview-method' },
                    { title: 'PM interview questions from Indian companies (NextLeap)', url: 'https://nextleap.app/interview-preparation/product-management/questions' },
                    { title: 'Guesstimate practice videos (YouTube search)', url: 'https://www.youtube.com/results?search_query=guesstimate+practice+india+pm' }
                ], quiz: [
                    { q: 'How do you start "How many ATMs are there in India?"', options: ['Give the first number that comes to mind', 'Break it into parts you can estimate, such as population and people per ATM', 'Say you would look it up', 'Count the ATMs you know in your city and stop there'], answer: 1, why: 'They want to see the steps. A clear method with a rough answer beats a lucky guess.' },
                    { q: 'Which part of a STAR story needs the most time?', options: ['The background of the company', 'What you did yourself', 'The names of the people involved', 'What the team did together'], answer: 1, why: 'Keep the situation short. Say "I" for your part, then finish with the result.' },
                    { q: 'You have an estimate. What do you do before you stop?', options: ['Add 10% to be safe', 'Compare it with something you know', 'Give it to two decimal places', 'Ask the interviewer if it is right'], answer: 1, why: 'If your answer means every family buys six phones a year, a step is wrong.' }
                ]
            }
        ]
    },
    {
        name: 'Enterprise AI and applying for jobs', weeks: [
            {
                label: 'Week 21', focus: 'AI for companies', items: [
                    { text: 'Design an Enterprise Knowledge Management Agent', detail: 'Knowledge management limits many enterprises. Design an internal RAG-based agent that securely indexes company Jira/Confluence/Slack, answers engineering/product queries, and respects employee access roles.', done_when: 'A secure architecture diagram combining RAG, role-based access control (RBAC), and source tracing.' },
                    { text: 'Understand AI Personalization & Recommender Systems', detail: 'Personalization is key to retention. Learn how collaborative filtering differs from content-based filtering, and how LLMs can extract user preferences dynamically from chat histories to build persistent user profiles.', done_when: 'You can explain the architecture of a personalized AI feed like TikTok or Spotify.' },
                    { text: 'Network at Physical Product/AI Meetups', detail: 'Attend offline meetups like ProductTank Bengaluru or eChai. Goal is genuine relationship building with other builders.', done_when: 'Attend 2+ physical events and connect with 5+ founders/PMs on LinkedIn.' },
                    { text: 'Seek feedback on your Enterprise Agent design', detail: 'Show your Knowledge Agent architecture to someone at a meetup. "I designed this for parsing Confluence, what would break in production?"', done_when: 'Received actionable feedback from an industry professional.' }
                ], resources: [
                    { title: 'Recommendation systems basics (Google)', url: 'https://developers.google.com/machine-learning/recommendation' },
                    { title: 'How agents remember things (LangChain)', url: 'https://docs.langchain.com/oss/python/concepts/memory' },
                    { title: 'People + AI Guidebook: is AI the right tool? (Google)', url: 'https://pair.withgoogle.com/guidebook/' },
                    { title: 'The Product Folks community', url: 'https://www.theproductfolks.com' },
                    { title: 'eChai: founder and startup events', url: 'https://echai.ventures/' }
                ], quiz: [
                    { q: 'What is hardest about an AI assistant for company documents?', options: ['Finding enough documents', 'Showing each person only what they are allowed to see', 'Making the chat window look good', 'Getting answers under one second'], answer: 1, why: 'If it can read everything, a new joiner could ask about salaries and get an answer.' },
                    { q: 'How can language models improve recommendations?', options: ['They remove the need for user data', 'They can learn tastes from text, such as reviews and chats', 'They always cost less than older methods', 'They show the same list to everyone'], answer: 1, why: 'Clicks show what someone chose. Text can show why.' },
                    { q: 'Why should a company assistant show its sources?', options: ['It makes the answers longer', 'It lowers the cost of each answer', 'The law requires a link in every answer', 'People can check the answer before they act on it'], answer: 3, why: 'Trust comes from being able to check. Sources also show you which documents are out of date.' }
                ]
            },
            {
                label: 'Week 22', focus: 'Choosing AI ideas, and outreach', items: [
                    { text: 'Learn when and how to use Synthetic Data', detail: 'Sometimes you do not have enough real data. You can use a strong model to write example cases, then use them to test your product or to train a smaller, cheaper model. Check a sample by hand, and read the provider\'s terms first, because some do not allow training other models on their output.', done_when: 'Wrote a script that generates 100 synthetic customer support tickets and their ideal resolutions.' },
                    { text: 'Apply AI Opportunity Prioritization Frameworks', detail: 'Not all AI features are worth building. Use a framework like RICE but adapted for AI: Impact, Confidence, Effort, plus Data Availability and Model Risk.', done_when: 'Prioritized 5 potential AI features for an Indian app using an adapted RICE framework.' },
                    { text: 'Conduct an AI Opportunity Assessment', detail: 'Before proposing any AI feature, systematically assess: (1) Is the problem repetitive enough for AI? (2) Is sufficient data available? (3) What is the cost of getting it wrong (risk)? (4) Can a simpler rules-based system solve it? (5) What is the competitive moat? Use a structured scoring matrix.', done_when: 'A completed AI Opportunity Assessment matrix for 3 potential features, with scoring across all 5 dimensions, and a recommendation.' },
                    { text: 'Create target tracking list: Tech + Startups', detail: 'Spreadsheet: 15-20 Big Tech, 15-20 AI Startups, hiring managers, status. You are preparing your final sprint.', done_when: '40+ companies tracked.' },
                    { text: 'Prepare personalized cold outreach based on your portfolio', detail: '"Hi [Name], I noticed your team is building X. I recently shipped Y (multi-modal AI tool) and wrote a teardown on Z..."', done_when: '5+ personalized outreach messages sent.' }
                ], resources: [
                    { title: 'People + AI Guidebook: is AI the right tool? (Google)', url: 'https://pair.withgoogle.com/guidebook/' },
                    { title: 'RICE scoring (Intercom)', url: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/' },
                    { title: 'What synthetic data is (IBM)', url: 'https://www.ibm.com/think/topics/synthetic-data' },
                    { title: 'Indian startup stories (Inc42)', url: 'https://inc42.com/startups/' },
                    { title: 'PM jobs at Y Combinator startups in India', url: 'https://www.ycombinator.com/jobs/role/product-manager/india' },
                    { title: 'Email templates for writing to recruiters (The Muse)', url: 'https://www.themuse.com/advice/how-to-email-a-recruiter' }
                ], quiz: [
                    { q: 'When does synthetic data help?', options: ['When you have too much real data', 'When real data is rare, sensitive or expensive', 'When you want to skip testing', 'When users ask to see their data'], answer: 1, why: 'It gets you started. Check it against real examples, because it copies the blind spots of the model that wrote it.' },
                    { q: 'What extra question do you ask when ranking AI ideas?', options: ['How many screens will it need?', 'Do we have the data, and what if the AI is wrong?', 'Which cloud provider is cheapest?', 'Will it look good in a demo?'], answer: 1, why: 'Reach, impact and effort still count. For AI, missing data or a costly mistake can sink a good idea.' },
                    { q: 'When is a simple rule better than AI?', options: ['When the answer is clear and rarely changes', 'When the feature is for a big company', 'When you have a lot of text', 'When users want a chat'], answer: 0, why: '"Free delivery above ₹199" is a rule. A rule is cheaper, faster and always right.' }
                ]
            },
            {
                label: 'Week 23', focus: 'Apply for jobs', items: [
                    { text: 'Submit 15-20 targeted applications', detail: 'Quality over quantity. Tailored resume, custom cover note, portfolio links.', done_when: '15-20 apps submitted with custom notes.' },
                    { text: 'Conduct 5+ referral conversations', detail: 'Lead with the role and why you fit: "I am applying for [role]. I built [project], which is close to what your team does. Would you be comfortable referring me?"', done_when: '5+ referral requests sent, 2+ confirmed.' },
                    { text: 'Continue 2-3 cases/week', detail: 'Don\'t stop practice during application season.', done_when: 'Case notebook at 30+.' },
                    { text: 'Polish all portfolio artifacts', detail: 'Final review of everything. Fix broken links, update metrics, proofread.', done_when: 'All artifacts reviewed and updated.' }
                ], resources: [
                    { title: 'Email templates for asking a favour or a referral (The Muse)', url: 'https://www.themuse.com/advice/3-email-templates-thatll-make-asking-for-a-favor-feel-less-awkward-for-both-people' },
                    { title: 'Email templates for writing to recruiters (The Muse)', url: 'https://www.themuse.com/advice/how-to-email-a-recruiter' },
                    { title: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/' },
                    { title: 'Naukri', url: 'https://www.naukri.com' },
                    { title: 'Instahyre', url: 'https://www.instahyre.com' },
                    { title: 'PM jobs at startups in India (Wellfound)', url: 'https://wellfound.com/role/l/product-manager/india' }
                ], quiz: [
                    { q: 'Which plan is likely to get more interviews?', options: ['100 applications with the same resume', '20 applications matched to the role, with referrals where you can', 'Waiting for recruiters to find you', 'Five applications to famous companies'], answer: 1, why: 'A referral or a clear match gets you read. The same resume everywhere usually does not.' },
                    { q: 'What do you send when you ask for a referral?', options: ['Your full life story', 'The exact role, why you fit, and a link to your work', 'A request to pass on your resume to everyone', 'A reminder every morning'], answer: 1, why: 'Make it easy. They should be able to forward your message as it is.' },
                    { q: 'You have not heard back after 10 days. What do you do?', options: ['Call the office every day', 'Send one short, polite follow-up and keep applying', 'Apply again with a new email address', 'Stop applying until they reply'], answer: 1, why: 'One follow-up is normal. Keep other applications moving, so one silence matters less.' }
                ]
            },
            {
                label: 'Week 24', focus: 'Final push', items: [
                    { text: 'Another 15-20 targeted applications', detail: 'Second wave. Check new postings at previous companies too.', done_when: 'Total 30-40+ applications tracked.' },
                    { text: 'Final mock interviews', detail: '3+ final mocks covering all types. Ask for brutal feedback.', done_when: '3+ final mocks with documented feedback.' },
                    { text: 'Small improvements only - no new projects', detail: 'Resist new projects. Deepen existing work. Depth > breadth.', done_when: 'Portfolio refined, no new projects started.' },
                    { text: 'Check totals: 30-40+ apps, 10+ referrals, 30+ cases', detail: 'Full tracker documentation of your journey.', done_when: 'All targets met. Interview-ready.' }
                ], resources: [
                    { title: 'The PM interview process, step by step (IGotAnOffer)', url: 'https://igotanoffer.com/en/advice/product-manager-interview-process' },
                    { title: 'Interview reviews (Glassdoor)', url: 'https://www.glassdoor.co.in/Interview/' },
                    { title: 'How to reply when you are rejected (The Muse)', url: 'https://www.themuse.com/advice/this-is-the-email-smart-people-send-when-theyre-rejected-for-a-job' }
                ], quiz: [
                    { q: 'It is the last week and you have an idea for a better project. What do you do?', options: ['Start it and pause your interviews', 'Write it down and improve what you already have', 'Swap it for your flagship project', 'Build half of it and add it to your resume'], answer: 1, why: 'One finished project you know well beats two half-done ones.' },
                    { q: '35 applications have led to 3 interviews. What does that tell you?', options: ['Your resume is not working at all', 'It is a fair start, so prepare well for those three', 'You should stop and take another course', 'You need 100 more applications this week'], answer: 1, why: 'Most applications get no reply. If you had none after 30, the resume would be the first thing to change.' },
                    { q: 'What helps you most in interviews by week 24?', options: ['A certificate from a known school', 'A shipped product, with users, changes and results you can explain', 'A resume that lists every tool', 'A long list of courses'], answer: 1, why: 'You can answer almost any question with a real example from it.' }
                ]
            }
        ]
    }
];
// What to practise each week: type of interview question, type of case, and a skill check
const WEEK_PRACTICE = [
    { mock: 'Product Sense', case: 'Product Sense', skill: 'jtbd', level: 1 },
    { mock: 'Execution', case: 'Execution', skill: 'northstar', level: 1 },
    { mock: 'AI/ML', case: 'Product Sense', skill: 'aillm', level: 1 },
    { mock: 'Technical', case: 'Execution', skill: 'sql', level: 1 },
    { mock: 'Product Sense', case: 'Product Sense', skill: 'prd', level: 1 },
    { mock: 'Execution', case: 'Execution', skill: 'abtesting', level: 1 },
    { mock: 'Product Sense', case: 'Product Sense', skill: 'design', level: 1 },
    { mock: 'AI/ML', case: 'Execution', skill: 'eval', level: 1 },
    { mock: 'Technical', case: 'Product Sense', skill: 'rag', level: 1 },
    { mock: 'Execution', case: 'Execution', skill: 'cohort', level: 1 },
    { mock: 'AI/ML', case: 'Critical Thinking', skill: 'prompt', level: 1 },
    { mock: 'Behavioral', case: 'Product Sense', skill: 'mlops', level: 1 },
    { mock: 'Technical', case: 'Critical Thinking', skill: 'agentic', level: 1 },
    { mock: 'AI/ML', case: 'Strategy', skill: 'aicost', level: 1 },
    { mock: 'Product Sense', case: 'Critical Thinking', skill: 'responsible', level: 1 },
    { mock: 'Strategy', case: 'Strategy', skill: 'northstar', level: 2 },
    { mock: 'Behavioral', case: 'Product Sense', skill: 'prd', level: 2 },
    { mock: 'Behavioral', case: 'Strategy', skill: 'jtbd', level: 2 },
    { mock: 'Product Sense', case: 'Product Sense', skill: 'design', level: 2 },
    { mock: 'Guesstimate', case: 'Guesstimate', skill: 'abtesting', level: 2 },
    { mock: 'Strategy', case: 'Strategy', skill: 'rag', level: 2 },
    { mock: 'Strategy', case: 'Strategy', skill: 'prioritize', level: 1 },
    { mock: 'Execution', case: 'Critical Thinking', skill: 'eval', level: 2 },
    { mock: 'Strategy', case: 'Critical Thinking', skill: 'aillm', level: 2 }
];
const SKILL_RESOURCES = {
    jtbd: [{ title: 'Know your customers\' "jobs to be done" (Harvard Business Review)', url: 'https://hbr.org/2016/09/know-your-customers-jobs-to-be-done' }, { title: 'Jobs-to-be-done theory (Christensen Institute)', url: 'https://www.christenseninstitute.org/theory/jobs-to-be-done/' }],
    prd: [{ title: 'Examples of PRDs and one-pagers (Lenny\'s Newsletter)', url: 'https://www.lennysnewsletter.com/p/prds-1-pagers-examples' }, { title: 'AI PRD template (Product School, asks for an email)', url: 'https://productschool.com/resources/templates/ai-prd' }],
    northstar: [{ title: 'The North Star Playbook (Amplitude)', url: 'https://amplitude.com/books/north-star' }, { title: 'Guardrail metrics explained (Shopify)', url: 'https://www.shopify.com/blog/guardrail-metrics' }],
    abtesting: [{ title: 'A/B testing guide (Optimizely)', url: 'https://www.optimizely.com/optimization-glossary/ab-testing/' }, { title: 'Sample size calculator (Evan Miller)', url: 'https://www.evanmiller.org/ab-testing/sample-size.html' }],
    design: [{ title: 'Design thinking (IDEO)', url: 'https://designthinking.ideo.com/' }, { title: 'Laws of UX', url: 'https://lawsofux.com/' }],
    sql: [{ title: 'SQLBolt: learn SQL in the browser', url: 'https://sqlbolt.com/' }, { title: 'SQL interview questions (DataLemur)', url: 'https://datalemur.com/questions' }],
    cohort: [{ title: 'Cohort analysis guide (Amplitude)', url: 'https://amplitude.com/blog/cohort-analysis' }],
    prioritize: [{ title: 'RICE scoring (Intercom)', url: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/' }, { title: 'People + AI Guidebook: is AI the right tool? (Google)', url: 'https://pair.withgoogle.com/guidebook/' }],
    rag: [{ title: 'RAG explained (Pinecone)', url: 'https://www.pinecone.io/learn/retrieval-augmented-generation/' }, { title: 'Build a RAG app (LangChain)', url: 'https://docs.langchain.com/oss/python/deepagents/rag' }],
    aillm: [{ title: 'AI for Everyone, by Andrew Ng (Coursera)', url: 'https://www.coursera.org/learn/ai-for-everyone' }, { title: 'How language models work, with pictures (3Blue1Brown)', url: 'https://www.3blue1brown.com/lessons/gpt' }, { title: 'How to build AI product sense (Lenny\'s Newsletter)', url: 'https://www.lennysnewsletter.com/p/how-to-build-ai-product-sense' }],
    eval: [{ title: 'A PM\'s complete guide to evals (Lenny\'s Newsletter)', url: 'https://www.lennysnewsletter.com/p/beyond-vibe-checks-a-pms-complete' }, { title: 'Your AI product needs evals (Hamel Husain)', url: 'https://hamel.dev/blog/posts/evals/' }],
    prompt: [{ title: 'Prompt engineering guide (OpenAI)', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering' }, { title: 'Prompting best practices (Claude)', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' }],
    agentic: [{ title: 'Building effective agents (Anthropic)', url: 'https://www.anthropic.com/research/building-effective-agents' }, { title: 'What agentic AI is (IBM)', url: 'https://www.ibm.com/think/topics/agentic-ai' }, { title: 'What the Model Context Protocol is', url: 'https://modelcontextprotocol.io/docs/getting-started/intro' }],
    responsible: [{ title: 'AI principles (Google)', url: 'https://ai.google/principles/' }, { title: 'Recommendation on the ethics of AI (UNESCO)', url: 'https://www.unesco.org/en/artificial-intelligence/recommendation-ethics' }, { title: 'India\'s DPDP Rules, 2025: government summary (PDF)', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf' }],
    mlops: [{ title: 'MLOps explained (Google Cloud)', url: 'https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning' }],
    aicost: [{ title: 'Live comparison of AI models: quality, speed and price (Artificial Analysis)', url: 'https://artificialanalysis.ai/models' }, { title: 'Current OpenAI prices', url: 'https://developers.openai.com/api/docs/pricing' }, { title: 'Current Claude prices', url: 'https://platform.claude.com/docs/en/about-claude/pricing' }]
};
const MOCK_INTERVIEWS = [
    { co: 'Google', role: 'APM', level: 'Easy', cat: 'Product Sense', q: 'How would you improve Google Maps for a blind person?', flow: '1. Goals/Users. 2. Identify pain points (audio clutter). 3. Solutions (haptic feedback, bone conduction).' },
    { co: 'Google', role: 'PM', level: 'Hard', cat: 'Execution', q: 'YouTube watch time dropped by 5%. What do you do?', flow: '1. Clarify metric and time frame. 2. Internal factors (bad release, tracking issue). 3. External (seasonality, competitor).' },
    { co: 'Swiggy', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design an AI feature for Swiggy Instamart.', flow: '1. User goals. 2. "Forget-me-not" cart feature based on order history. 3. Recipe-to-cart integration.' },
    { co: 'Swiggy', role: 'Product Analytics', level: 'Medium', cat: 'Guesstimate', q: 'Estimate the number of daily active delivery partners for Swiggy in Bengaluru.', flow: 'Top-down: population -> working -> ordering frequency -> orders/day -> deliveries/partner. Bottom-up: zones -> partners/zone.' },
    { co: 'Zepto', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'Zepto wants to expand into Tier 2 cities. Should they?', flow: 'Market sizing, operational feasibility (dark stores setup), unit economics in lower-density areas, competitor presence.' },
    { co: 'Zepto', role: 'APM', level: 'Medium', cat: 'Execution', q: 'Our 10-minute delivery promise is failing 20% of the time. How to debug?', flow: 'Segment the failures: time of day, specific dark stores, weather, order category (heavy items vs light).' },
    { co: 'Flipkart', role: 'PM', level: 'Medium', cat: 'Technical', q: 'Explain how a recommendation engine works to a 5-year-old.', flow: 'Use analogies! "Imagine a librarian who knows every book you ever read, and finds new ones that your friends liked."' },
    { co: 'Flipkart', role: 'Senior PM', level: 'Hard', cat: 'Strategy', q: 'How do we counter Amazon Prime stickiness in India?', flow: 'Start from what Prime members really use. Then look at what Flipkart has: the free Plus tier, the paid Black plan, SuperCoins, strength in smaller cities, and fast delivery through Minutes.' },
    { co: 'Microsoft', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design a physical wallet for a teenager.', flow: 'Constraint: teenagers don\'t carry cash much (UPI). Wallet needs to hold ID, a tracking device (AirTag), and be phone-attachable (MagSafe).' },
    { co: 'Microsoft', role: 'Senior PM', level: 'Hard', cat: 'Behavioral', q: 'Tell me about a time your product failed post-launch.', flow: 'Use STAR. Focus on the learning, how you communicated the failure to stakeholders, and the pivot.' },
    { co: 'Uber', role: 'APM', level: 'Easy', cat: 'Guesstimate', q: 'How many Uber rides happen in Mumbai on a rainy day?', flow: 'Spike in demand vs drop in supply. Calculate total working pop., subtract WFH, calculate auto/bus users shifting to cabs.' },
    { co: 'Uber', role: 'Director', level: 'Hard', cat: 'Execution', q: 'Driver cancellations have spiked by 30%. How to fix?', flow: 'Analyze *why* (destination visibility, traffic, low fare). Fixes: better incentive mapping, penalize selective cancellations if abuse detected.' },
    { co: 'Atlassian', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design Jira for a non-software team (e.g., HR).', flow: 'Remove sprints. Focus on continuous flow (Kanban), sensitive data masking, SLA tracking for employee tickets.' },
    { co: 'Atlassian', role: 'APM', level: 'Medium', cat: 'Technical', q: 'What happens when you type Jira.com in the browser?', flow: 'DNS lookup, TCP handshake, TLS setup, HTTP request, Load Balancer, Web Server, DB fetch, Render DOM.' },
    { co: 'Paytm', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'Should Paytm build its own credit card?', flow: 'Look at card fees, default risk, cost of winning users and RBI rules. Paytm Payments Bank lost its licence in April 2026, so Paytm would have to work with a partner bank.' },
    { co: 'Paytm', role: 'Senior PM', level: 'Medium', cat: 'Execution', q: 'UPI failure rates increased from 1% to 4%. Diagnose.', flow: 'Is it bank-specific (SBI down?), NPCI switch issue, app update bug, or telecom network outage in a region?' },
    { co: 'Zomato', role: 'APM', level: 'Easy', cat: 'Product Sense', q: 'How would you increase average order value (AOV) on Zomato?', flow: 'Cross-selling (add a drink?), free delivery thresholds, dynamic pricing during rush, group ordering feature.' },
    { co: 'Zomato', role: 'PM', level: 'Medium', cat: 'Guesstimate', q: 'Estimate the amount of biryani ordered on Zomato on New Years Eve.', flow: 'Total active users -> % celebrating -> % ordering in -> % choosing biryani -> avg portion size.' },
    { co: 'Google', role: 'APM', level: 'Medium', cat: 'Product Sense', q: 'Design a library app for kids.', flow: '1. Goal: encourage reading. 2. Users: Kids (gamification), Parents (monitoring). 3. Solutions: interactive read-alouds, visual discovery.' },
    { co: 'Google', role: 'APM', level: 'Medium', cat: 'Technical', q: 'How does Google Search indexing work? Explain to a non-technical person.', flow: 'Crawling (reading books), Indexing (creating the catalog), Serving (librarian finding exact match fast).' },
    { co: 'Google', role: 'PM', level: 'Hard', cat: 'Execution', q: 'Gmail sign-ups dropped 10% today. Debug.', flow: '1. Internal (server down, bad push). 2. External (competitor launch, internet outage in region). Segment by geo/device/platform.' },
    { co: 'Meta', role: 'APM', level: 'Medium', cat: 'Product Sense', q: 'WhatsApp now shows ads in the Updates tab. How would you grow its revenue without putting ads in chats?', was: 'How would you monetize WhatsApp without ads?', flow: 'List what already earns money (business messages, ads in Status, paid channels). Then find the next source that keeps private chats clean: tools for small shops, payments, or AI agents that answer customers.' },
    { co: 'Meta', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'Should Instagram build a dating feature?', flow: 'Alignment with mission. Pros: high engagement, rich graph. Cons: cannibalization, brand dilution. Competitor analysis (Tinder, Bumble).' },
    { co: 'Meta', role: 'APM', level: 'Medium', cat: 'Execution', q: 'Facebook Marketplace transactions decreased by 15%. Why?', flow: 'Look at funnel: Impressions -> Clicks -> Messages -> Sales. Did an algo update hide listings? Did spam filters catch legit messages?' },
    { co: 'Amazon', role: 'APM', level: 'Easy', cat: 'Product Sense', q: 'Design an Amazon delivery tracker for the visually impaired.', flow: 'Voice integration (Alexa). High contrast UI. Haptic pings when the driver is within 100 meters.' },
    { co: 'Amazon', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'Should Amazon acquire a major movie theater chain?', flow: 'Synergies with Prime Video. Omnichannel experience. Downsides: real estate costs, declining cinema attendance.' },
    { co: 'Amazon', role: 'APM', level: 'Medium', cat: 'Guesstimate', q: 'Estimate the number of Amazon Prime packages delivered in Delhi daily.', flow: 'Pop of Delhi -> households -> % Prime members -> orders/year -> divide by 365 -> multiply by items/order.' },
    { co: 'Stripe', role: 'PM', level: 'Hard', cat: 'Product Sense', q: 'Build Stripe for creators/influencers.', flow: 'Identify pain points (split payments for collabs, irregular income, tax handling). Solutions: automated rev-share, instant payouts.' },
    { co: 'Stripe', role: 'APM', level: 'Medium', cat: 'Execution', q: 'Payment failure rates on Stripe Checkout increased by 2%. Diagnose.', flow: 'Segment by: Merchant type, Geography (is a specific country blocking it?), Payment Method (Credit vs UPI), Issuing Bank (is HDFC down?).' },
    { co: 'Uber', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design Uber for taking kids to school.', flow: 'Safety is #1. Certified drivers with cameras. Real-time GPS sharing with parents. Carpool feature for the same neighborhood.' },
    { co: 'Uber', role: 'APM', level: 'Easy', cat: 'Strategy', q: 'How would you make Uber stand out from Rapido and Ola in India today?', was: 'How would you differentiate Uber from Ola in India today?', flow: 'Compare what each one is known for. Rapido grew on cheap bikes and autos and low fees for drivers. Uber has airports, intercity, corporate accounts and Uber One. Choose one position and defend it.' },
    { co: 'Airbnb', role: 'APM', level: 'Medium', cat: 'Product Sense', q: 'Design an Airbnb experience targeted at digital nomads.', flow: 'Needs: ultra-fast WiFi standard, desk setup, longer-term discounts, community building with other nomads nearby.' },
    { co: 'Airbnb', role: 'PM', level: 'Hard', cat: 'Execution', q: 'Bookings in Paris dropped 30% week-over-week. What happened?', flow: 'Seasonality? Macro event (Olympics over? Terror threat?). Internal: Did search ranking change? Pricing bug?' },
    { co: 'Airbnb', role: 'PM', level: 'Medium', cat: 'Strategy', q: 'Should Airbnb enter the flight booking space?', flow: 'End-to-end travel vision. High CAC in flights, low margin. Better to partner or focus strictly on stay/experiences.' },
    { co: 'Spotify', role: 'APM', level: 'Medium', cat: 'Product Sense', q: 'Improve Spotify podcast discovery.', flow: 'Currently mixed with music. Fix: separate tab, snippet previews (TikTok style), transcript search, host AMA integration.' },
    { co: 'Spotify', role: 'PM', level: 'Hard', cat: 'Execution', q: 'Listening hours per user dropped 5%. Investigate.', flow: 'Which cohort? (e.g., commuters working from home). Is it music or podcasts? Did a competitor give a free trial? App crash rate?' },
    { co: 'Spotify', role: 'APM', level: 'Medium', cat: 'Guesstimate', q: 'How much data does Spotify serve in a minute globally?', flow: 'Total MAU -> concurrent users right now -> avg bitrate (160kbps) -> multiply.' },
    { co: 'Flipkart', role: 'APM', level: 'Easy', cat: 'Strategy', q: 'How to increase Grocery adoption on Flipkart?', flow: 'Cross-promote during big sales. Subscriptions (milk/bread). Gamified streaks for ordering.' },
    { co: 'Flipkart', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design a feature to reduce apparel returns.', flow: 'Size issue is #1. Add AR sizing via camera. Standardize sizing across brands by gathering user fit data.' },
    { co: 'Swiggy', role: 'APM', level: 'Medium', cat: 'Execution', q: 'Customer support tickets related to food spillage increased. Action?', flow: 'Identify restaurant (packaging issue) vs driver (driving issue). Introduce mandatory seal packaging for top offenders.' },
    { co: 'Swiggy', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'Between Instamart and Dineout, where should Swiggy allocate 70% of its budget?', flow: 'Analyze TAM, frequency of use, unit economics. Instamart has higher frequency, Dineout has higher AOV and margins.' },
    { co: 'Zepto', role: 'APM', level: 'Easy', cat: 'Product Sense', q: 'How would you design a paid membership for Zepto that people keep renewing?', was: 'How to increase Zepto Pass subscriptions?', flow: 'Find who orders often and what annoys them (delivery and handling fees). Offer a trial, show savings at checkout, and make sure members order more, not just pay less.' },
    { co: 'Zepto', role: 'PM', level: 'Medium', cat: 'Technical', q: 'How would you architect the inventory management for a dark store?', flow: 'Real-time sync between POS and app. Safety stock algorithms. Expiry tracking using barcode scanning at inbound.' },
    { co: 'Paytm', role: 'APM', level: 'Easy', cat: 'Execution', q: 'Paytm Soundbox activations dropped in rural areas. Why?', flow: 'Network connectivity issues. Language barriers in UI. Pricing compared to PhonePe box.' },
    { co: 'Paytm', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design an investment feature for Paytm users with low income.', flow: 'Very small investments (₹10 mutual funds), rounding up UPI payments, and simple lessons at the right moment.' },
    { co: 'Atlassian', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'How does Confluence compete with Notion?', flow: 'Notion wins on aesthetics/speed. Confluence wins on deep Jira integration and enterprise permissions. Lean into the ecosystem.' },
    { co: 'Atlassian', role: 'APM', level: 'Medium', cat: 'Execution', q: 'Trello board creation is down 15%. How to investigate?', flow: 'Are signups down? Or just creation? Maybe the onboarding is broken. Did we change the "Create" button position?' },
    { co: 'Microsoft', role: 'APM', level: 'Easy', cat: 'Product Sense', q: 'Improve Microsoft Teams for university students.', flow: 'Integrate canvas/blackboard. Add deeply integrated study rooms with Spotify. Focus on mobile experience.' },
    { co: 'Microsoft', role: 'PM', level: 'Medium', cat: 'Strategy', q: 'Copilot is built into Excel. How would you get more finance teams to use it every week?', was: 'Should Microsoft integrate ChatGPT into Excel?', flow: 'Find out where people try it once and stop. Finance teams care about being right and being able to check. Focus on one weekly job, show the working, and measure repeat use.' },
    { co: 'Google', role: 'PM', level: 'Hard', cat: 'Product Sense', q: 'Design YouTube for elderly users.', flow: 'Large text, high contrast. Voice-heavy navigation. Aggressive spam/scam video filtering. Simpler share mechanics.' },
    { co: 'Google', role: 'APM', level: 'Easy', cat: 'Behavioral', q: 'Tell me about a time you had to influence engineers without authority.', flow: 'STAR method. Used data/user research to convince them. Framed problem as an impact opportunity rather than a dictate.' },
    { co: 'Meta', role: 'PM', level: 'Medium', cat: 'Guesstimate', q: 'Estimate server costs for storing WhatsApp status updates in India.', flow: 'Daily statuses uploaded -> average size (image 100kb, video 2mb) -> storage cost per GB. Remember they delete in 24h.' },
    { co: 'Amazon', role: 'APM', level: 'Easy', cat: 'Technical', q: 'Explain latency vs throughput using a supermarket analogy.', flow: 'Latency = time one person waits in line. Throughput = how many people check out per hour.' },
    { co: 'Amazon', role: 'PM', level: 'Medium', cat: 'Execution', q: 'Prime Video streams buffered 5% more yesterday. Why?', flow: 'Was a major live event happening? (IPL). AWS CDN node down? App update introduced a decoding bug?' },
    { co: 'Stripe', role: 'APM', level: 'Medium', cat: 'Strategy', q: 'What is Stripe\'s moat?', flow: 'Developer experience (APIs). High authorization rates via machine learning. Switching cost for integrated platforms.' },
    { co: 'Stripe', role: 'APM', level: 'Easy', cat: 'Product Sense', q: 'What metric would you look at to evaluate Stripe Link?', flow: 'Conversion rate of checkout vs non-Link checkout. Abandoned cart reduction.' },
    { co: 'Uber', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'Should Uber acquire a bike-sharing (Yulu) startup?', flow: 'Completes the multi-modal transport vision. Last-mile problem. Good for unit economics in congested areas.' },
    { co: 'Uber', role: 'APM', level: 'Medium', cat: 'Execution', q: 'Average ETA increased by 2 minutes. What do you do?', flow: 'Slice by region, time. Evaluate if routing algorithm updated. Did a mass event cause local gridlock?' },
    { co: 'Airbnb', role: 'APM', level: 'Medium', cat: 'Behavioral', q: 'Describe a time you used data to solve a problem.', flow: 'Describe the dataset, the analysis (SQL/Excel), the insight discovered, and the business impact.' },
    { co: 'Zomato', role: 'PM', level: 'Medium', cat: 'Execution', q: 'Zomato Gold sales dropped. Diagnose.', flow: 'Is it end-of-month (users have less cash)? Did restaurants opt-out causing less value? Competitor offer?' },
    { co: 'Zomato', role: 'APM', level: 'Easy', cat: 'Strategy', q: 'Zomato\'s parent, Eternal, already sells event tickets through District. Should it also enter ride-hailing?', was: 'What should Zomato build next: event ticketing or ride-hailing?', flow: 'District fits "going out". Rides look close, but need drivers, low fares and heavy spending against Uber, Rapido and Ola. Compare with partnering.' },
    { co: 'Swiggy', role: 'APM', level: 'Easy', cat: 'Technical', q: 'How does live location tracking work?', flow: 'Driver app pings GPS coords -> sends to backend via WebSocket -> pushes to customer app WebSocket -> renders on map.' },
    { co: 'Flipkart', role: 'PM', level: 'Hard', cat: 'Product Sense', q: 'Improve search for a user who doesn\'t speak English well.', flow: 'Voice search (Vernacular). Image search (Google Lens style). Visual category navigation over text.' },
    { co: 'Zepto', role: 'PM', level: 'Medium', cat: 'Strategy', q: 'Swiggy and Blinkit also deliver food in about 10 minutes. How should Zepto Cafe win?', was: 'Zepto Cafe vs Instamart. How to win?', flow: 'Choose a moment to own, such as morning coffee or a 5 pm snack. Consistent quality from its own kitchens, a small menu, and adding food to a grocery order.' },
    { co: 'Paytm', role: 'APM', level: 'Easy', cat: 'Behavioral', q: 'Tell me about a time you prioritized ruthlessly.', flow: 'STAR method. Why did you cut features? How did you communicate to stakeholders? What was the outcome?' },
    { co: 'Google', role: 'PM', level: 'Hard', cat: 'Product Sense', q: 'Design Google Docs for code (a collaborative IDE).', flow: 'Users: pair programmers. Pain: setting up environments. Solution: Cloud-hosted environment, real-time cursors, built-in terminal.' },
    { co: 'Meta', role: 'APM', level: 'Easy', cat: 'Execution', q: 'Daily playtime on Meta Quest headsets dropped. Why?', was: 'Oculus headset daily playtime dropped. Why?', flow: 'New hot non-VR game launch? Summer weather (people outside)? Battery degradation on older headsets?' },
    { co: 'Amazon', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design a self-destruct feature for AWS S3 buckets.', flow: 'Goal: compliance/privacy. Feature: Time-To-Live (TTL) policies that securely wipe data without manual intervention.' },
    { co: 'Spotify', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'How should Spotify charge for audiobooks: inside Premium, as an add-on, or per title?', was: 'Should Spotify introduce paid audiobooks separately from Premium?', flow: 'Publishers are paid when people listen, so unlimited listening is costly. Compare the three on cost, simplicity and effect on Premium. A mix is possible: some hours included, then pay for more.' },
    { co: 'Meta', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'Should Instagram spin out Reels into a separate app?', flow: 'Cannibalization risk vs dedicated ecosystem growth (like TikTok). High friction in downloading a new app.' },
    { co: 'Meta', role: 'Senior PM', level: 'Hard', cat: 'Execution', q: 'Time spent on Instagram feed dropped, but Stories time went up. Is this bad?', flow: 'Analyze overall session time and ad revenue differences between Feed and Stories. If total LTV is up, it\'s a positive shift.' },
    { co: 'Airbnb', role: 'APM', level: 'Easy', cat: 'Behavioral', q: 'How do you handle conflicting feedback from two key stakeholders?', flow: 'Listen to both, align with the North Star metric, use data to break the tie, disagree and commit.' },
    { co: 'Cred', role: 'Senior PM', level: 'Hard', cat: 'Strategy', q: 'How does Cred monetize if they give everything away for free?', flow: 'Payments (CRED got its payment aggregator licence in March 2026), lending through partners, insurance and travel, and brands that pay to reach people with good credit scores.' },
    { co: 'Cred', role: 'PM', level: 'Medium', cat: 'Execution', q: 'Cred coins redemption rate is dropping. Why?', flow: 'Reward catalogue fatigue? Inflation of coins (too easy to earn)? UI changes burying the rewards section?' },
    { co: 'Amazon', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design a smart mirror for Amazon.', flow: 'AR try-ons for clothes (driving e-commerce), Alexa integration (weather, news), health tracking.' },
    { co: 'Amazon', role: 'Senior PM', level: 'Hard', cat: 'Technical', q: 'Design the backend architecture for Amazon Prime Day.', flow: 'Autoscaling groups, caching (Redis/Memcached) for catalog, message queues (SQS) to decouple checkout/inventory.' },
    { co: 'Stripe', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'Is there room for a new payment gateway in India given Razorpay/PayU?', flow: 'Yes, if it is very focused: payments from abroad for exporters and freelancers, subscriptions with UPI Autopay, or shops that sell online and offline.' },
    { co: 'Stripe', role: 'APM', level: 'Medium', cat: 'Execution', q: 'API latency spiked to 500ms. What is your immediate action?', flow: 'Rollback recent deploys. Check Datadog/NewRelic. Communicate to merchants. Scale up read-replicas if DB is choking.' },
    { co: 'Spotify', role: 'Director', level: 'Hard', cat: 'Product Sense', q: 'How would you adapt Spotify for the Indian rural market?', flow: 'Low bandwidth (offline first), vernacular focus, shared device support, extremely low battery drain app version.' },
    { co: 'Spotify', role: 'PM', level: 'Medium', cat: 'Behavioral', q: 'Tell me about a time you missed a deadline.', flow: 'Own the mistake. Explain the roadblock, how you recalibrated expectations, and the process you implemented to prevent it again.' },
    { co: 'Google', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'How would you restructure Google Cloud to compete with AWS in India?', flow: 'Look at what India needs (government, banks, AI start-ups), local data centres, price, developer support, and selling together with Google Workspace.' },
    { co: 'Google', role: 'Director', level: 'Hard', cat: 'Execution', q: 'YouTube Shorts is cannibalizing watch time from long-form. How do you manage this?', flow: 'Separate monetization models. Creator incentives for long-form. Algorithmic balance. Measure total creator earnings, not just views.' },
    { co: 'Google', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'Google designs its own Tensor chip for Pixel phones. Should it keep doing that or buy from Qualcomm?', was: 'Should Google build its own chip for Pixel phones instead of using Tensor?', flow: 'List what an own chip gives (AI on the phone, longer updates, control) and what it costs (R&D, supply risk, speed compared with rivals). Pixel sells few phones, so the cost per phone matters.' },
    { co: 'Meta', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'Meta is closing Workplace, its tool for companies. If you built a new B2B business at Meta, where would you start?', was: 'How would you build a B2B division within Meta?', flow: 'Learn from Workplace: it competed with Teams and Slack without a clear advantage. Start where businesses already depend on Meta: WhatsApp messages and ads. AI agents for customer chats are a natural next step.' },
    { co: 'Meta', role: 'Director', level: 'Hard', cat: 'Execution', q: 'Threads has passed 500 million monthly users. What is your 90-day plan to make more of them come back every day?', was: 'Threads is losing DAU after initial hype. What is your 90-day plan?', flow: 'Compare daily and monthly use. Find what daily users do that others do not. Improve the first week, replies and live topics, and rely less on traffic pushed from Instagram.' },
    { co: 'Amazon', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'Design a 3-year roadmap for Amazon India to dominate Tier 3 cities.', flow: 'Delivery network (hubs and local partners), regional languages, tools for local sellers, and payment options where people prefer cash.' },
    { co: 'Amazon', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'Amazon already sells medicines and lab tests in India. How far into healthcare should it go?', was: 'Should Amazon build a healthcare platform in India?', flow: 'List the steps: pharmacy, lab tests, online doctors, insurance. Compare fit with delivery, trust, and rules (telemedicine guidelines, drug laws, the DPDP Act for health data).' },
    { co: 'Flipkart', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'Flipkart has a free Plus tier and a paid Black plan. How would you make loyalty the reason people open Flipkart first?', was: 'Design a loyalty program that makes Flipkart the default shopping app.', flow: 'Check that people understand the tiers. Keep one simple promise for each, use quick commerce (Minutes) for frequent use, and measure extra orders, not sign-ups.' },
    { co: 'Flipkart', role: 'Director', level: 'Hard', cat: 'Execution', q: 'Flipkart Big Billion Days conversion rate dropped vs last year. Root cause analysis.', flow: 'Segment by category, payment method, device. Compare against traffic quality. Analyze deal attractiveness, competitor timing.' },
    { co: 'Uber', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'Build a 5-year vision for Uber in the EV transition.', flow: 'EV fleet incentives, charging infra partnerships, range anxiety solutions, driver financing for EV purchase, green branding.' },
    { co: 'Swiggy', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'How should Swiggy balance profit and growth today?', was: 'How should Swiggy think about profitability vs growth in 2025?', flow: 'Food delivery makes money. Instamart is still losing it while rivals open more stores. Decide how much food delivery profit to spend on Instamart, in which cities, and when to stop.' },
    { co: 'Zomato', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'How should District, Eternal\'s going-out app, compete with BookMyShow?', was: 'Should Zomato enter the events and nightlife space beyond Blinkit?', flow: 'BookMyShow is the habit for movies. District has dining and Zomato\'s customers. Win where the two meet (dinner and a show), get exclusive events, and fix fees and resale.' },
    { co: 'Razorpay', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design a payment solution for street vendors.', flow: 'QR code-based, zero-cost UPI, offline mode with sync, multilingual interface, daily settlement to bank.' },
    { co: 'Razorpay', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'Fi stopped its banking service in 2026. Should Razorpay still build a full banking product for businesses?', was: 'Should Razorpay build a full-stack neobank?', flow: 'Fi depended on a partner bank and served consumers. Businesses pay for payroll, vendor payments and tax. Razorpay already has their payments. Compare building on partner banks with getting a licence.' },
    { co: 'Razorpay', role: 'APM', level: 'Medium', cat: 'Execution', q: 'Payment success rate dropped for a specific bank. What do you do?', flow: 'Isolate the bank. Check if maintenance window. Route through backup PSP. Communicate to affected merchants.' },
    { co: 'Ola', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'How would you improve Ola for travel between cities?', was: 'Design Ola for intercity travel.', flow: 'Different from intra-city: fixed pricing, driver meal breaks, luggage capacity, safety features for highways.' },
    { co: 'Ola', role: 'APM', level: 'Easy', cat: 'Execution', q: 'Ola Electric scooter complaints are surging online. How to handle?', flow: 'Categorize: hardware vs software. Prioritize safety issues. Accelerate service center expansion. PR response strategy.' },
    { co: 'Ola', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'Ola Electric and Ola\'s ride business are now separate companies. If you ran the ride business, how would you win back riders?', was: 'Should Ola focus on ride-hailing or EV manufacturing?', flow: 'Rapido and Uber have grown while Ola has shrunk. Riders leave when drivers leave. Fix driver earnings and cancellations in a few cities first.' },
    { co: 'Meesho', role: 'APM', level: 'Easy', cat: 'Product Sense', q: 'Meesho began with resellers and now sells mostly to shoppers directly. How would you help a first-time online shopper in a small town?', was: 'How would you improve the reseller experience on Meesho?', flow: 'Fears: is it real, will it fit, can I return it? Use voice and local language, real photos from buyers, cash on delivery, and easy returns.' },
    { co: 'Meesho', role: 'PM', level: 'Medium', cat: 'Guesstimate', q: 'Estimate how many orders Meesho gets in a day.', was: 'Estimate the number of active resellers on Meesho.', flow: 'Active shoppers in a year × orders per shopper per year ÷ 365. Check it against another number, such as parcels per pincode.' },
    { co: 'Meesho', role: 'PM', level: 'Medium', cat: 'Strategy', q: 'Meesho vs Flipkart Shopsy. How is Meesho differentiated?', flow: 'Unbranded, low-price products, no commission for sellers, income from ads and logistics, its own delivery network (Valmo), and a focus on small towns.' },
    { co: 'Dream11', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Dream11 is now free to play. Design a feature that brings cricket fans back when there is no prize money.', was: 'Design a fantasy sports feature for a sport that has never been on Dream11.', flow: 'Find what is left when money is gone: showing you know cricket, playing with friends, and enjoying the match more. Build for friend groups during live matches.' },
    { co: 'Dream11', role: 'APM', level: 'Easy', cat: 'Execution', q: 'Dream11 app is crashing during IPL match starts. Action plan?', flow: 'Immediate: scale servers. Root cause: load testing gap. Long term: auto-scaling, CDN optimization, pre-match lineup lock.' },
    { co: 'Dream11', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'India banned real-money gaming in 2025, and Dream11 lost most of its revenue. How should it earn money now?', was: 'Should Dream11 expand internationally or deepen India?', flow: 'It has a large base of cricket fans but few ways to earn. Compare ads and sponsors, subscriptions, tickets and merchandise, and other countries. Choose by speed, size and law.' },
    { co: 'PhonePe', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'How to increase insurance penetration through PhonePe?', flow: 'Sachet insurance (Rs 10/day travel insurance). Nudge at payment moments. Claims experience is key differentiator.' },
    { co: 'PhonePe', role: 'APM', level: 'Easy', cat: 'Execution', q: 'PhonePe merchant onboarding in Tier 3 cities is slow. Why?', flow: 'Field agents bandwidth. Trust issues. Competition from Paytm. Simplify KYC process. Offer free QR kits.' },
    { co: 'PhonePe', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'Should PhonePe build a super-app similar to WeChat?', flow: 'Payments + commerce + entertainment. India regulatory stance on super-apps. Focus vs diversification debate.' },
    { co: 'BigBasket', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design a meal planning feature for BigBasket.', flow: 'Recipe suggestions -> auto-add ingredients to cart. Dietary preferences. Family size adjustment. Leftover management.' },
    { co: 'BigBasket', role: 'APM', level: 'Easy', cat: 'Guesstimate', q: 'Estimate how many kg of fruits BigBasket delivers daily in Bangalore.', flow: 'Bangalore households -> online grocery penetration -> BigBasket share -> avg fruit order weight -> daily.' },
    { co: 'Lenskart', role: 'PM', level: 'Medium', cat: 'Product Sense', q: 'Design an AI-powered eye health monitoring feature for Lenskart.', flow: 'Annual prescription tracking, screen time monitoring, blue light exposure alerts, prescription renewal reminders.' },
    { co: 'Lenskart', role: 'APM', level: 'Easy', cat: 'Strategy', q: 'How to increase Lenskart adoption in Tier 2 cities?', flow: 'Home try-on expansion, pop-up stores in malls, vernacular app, partnerships with local optometrists.' },
    { co: 'Google', role: 'PM', level: 'Medium', cat: 'AI/ML', q: 'How would you evaluate if a new AI feature is ready to ship?', flow: 'Accuracy thresholds, fairness audits, user testing with diverse cohorts, edge case coverage, rollback plan.' },
    { co: 'Google', role: 'APM', level: 'Medium', cat: 'AI/ML', q: 'Gmail can draft replies for you with AI. What could go wrong, and how would you measure it?', was: 'Should Gmail auto-draft replies using AI? What are the risks?', flow: 'Wrong facts sent by accident, a tone that does not fit, private details in the wrong email, and hidden instructions in an email. For each one, name a check and a number.' },
    { co: 'Meta', role: 'PM', level: 'Hard', cat: 'AI/ML', q: 'How would you build responsible AI guidelines for Instagram content moderation?', flow: 'Define harm categories. False positive/negative tradeoffs. Cultural context. Appeal mechanisms. Transparency reports.' },
    { co: 'Amazon', role: 'PM', level: 'Medium', cat: 'AI/ML', q: 'Amazon has an AI shopping assistant. How would you improve it for shoppers in India?', was: 'Design an AI shopping assistant for Amazon.', flow: 'Who does it help? People who know the need but not the product. Local languages, voice, budgets, and honest answers from reviews. Measure decisions, not chats.' },
    { co: 'Flipkart', role: 'APM', level: 'Easy', cat: 'AI/ML', q: 'How would AI improve Flipkart customer support?', flow: 'Intent classification, automated refund decisions, sentiment-based routing to agents, proactive issue detection.' },
    { co: 'Swiggy', role: 'PM', level: 'Medium', cat: 'AI/ML', q: 'Design an AI feature to predict and prevent order cancellations.', flow: 'Historical data: time of day, restaurant prep time, driver availability. Proactive alerts to customers about delays.' },
    { co: 'Google', role: 'Senior PM', level: 'Hard', cat: 'Technical', q: 'Design the data pipeline for Google Trends.', flow: 'Search query aggregation, anonymization, normalization by geography, real-time processing (Apache Beam), visualization API.' },
    { co: 'Microsoft', role: 'PM', level: 'Hard', cat: 'AI/ML', q: 'How should Copilot handle conflicting instructions in a Word document?', flow: 'Priority hierarchy. User intent disambiguation. Show alternatives rather than choosing. Undo/version history.' },
    { co: 'Microsoft', role: 'APM', level: 'Medium', cat: 'Execution', q: 'LinkedIn feed engagement is down 8%. What is your hypothesis?', flow: 'Content quality degradation (too many AI posts?). Algorithm change. Competitor (Threads). Seasonal (summer).' },
    { co: 'Microsoft', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'How should Microsoft position LinkedIn against professional networking startups?', flow: 'Lean into data moat. Creator tools. Learning platform integration. Premium value proposition. Enterprise hiring solutions.' },
    { co: 'Cred', role: 'APM', level: 'Easy', cat: 'Product Sense', q: 'Design a feature to help Cred users save more money.', flow: 'Bill analysis, subscription tracker (cancel unused), round-up savings, cashback optimization suggestions.' },
    { co: 'Cred', role: 'PM', level: 'Medium', cat: 'Strategy', q: 'Should Cred expand to Tier 2 cities?', flow: 'Credit card penetration is low. But growing. First-mover advantage. Adjust minimum score threshold. Educate users.' },
    { co: 'Zomato', role: 'PM', level: 'Hard', cat: 'AI/ML', q: 'Build an AI-powered restaurant recommendation engine for Zomato.', flow: 'Beyond ratings: mood, time of day, weather, past orders, group preferences, dietary restrictions, budget.' },
    { co: 'Zepto', role: 'APM', level: 'Medium', cat: 'Guesstimate', q: 'Estimate the number of dark stores Zepto needs in Mumbai.', flow: 'Mumbai area -> serviceable zones -> delivery radius per store -> overlap optimization -> demand density.' },
    { co: 'Uber', role: 'PM', level: 'Medium', cat: 'AI/ML', q: 'How would you use AI to improve driver-rider matching?', flow: 'Predict ride duration, driver preferences, traffic patterns, optimal positioning algorithms, behavioral matching.' },
    { co: 'Stripe', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'How should Stripe use stablecoins?', was: 'How should Stripe think about crypto payments?', flow: 'Stablecoins track the dollar, so prices do not swing. Stripe bought Bridge, a stablecoin company. Best use: paying across borders. Look at cost, speed, rules in each country, and what merchants ask for.' },
    { co: 'Airbnb', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'Design Airbnb for long-term stays (1-6 months).', flow: 'Different from short stays: lease-like agreements, maintenance expectations, pricing models, host guarantees, utility inclusion.' },
    { co: 'Spotify', role: 'APM', level: 'Easy', cat: 'Product Sense', q: 'Design a collaborative playlist feature for road trips.', flow: 'Multiple contributors, voting on songs, mood-based auto-additions, duration matching to trip length.' },
    { co: 'Paytm', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'RBI cancelled Paytm Payments Bank\'s licence in April 2026. How should Paytm rebuild trust and market share?', was: 'Post-RBI restrictions, how should Paytm rebuild trust and market share?', flow: 'UPI still works through partner banks. Tell users and shopkeepers clearly what changed. Win with merchants (Soundbox, loans through partners) before consumers.' },
    { co: 'Razorpay', role: 'Senior PM', level: 'Hard', cat: 'Technical', q: 'Design a fraud detection system for Razorpay.', flow: 'Real-time ML scoring, velocity checks, device fingerprinting, merchant risk profiling, chargeback prediction.' },
    { co: 'Google', role: 'PM', level: 'Medium', cat: 'Guesstimate', q: 'Estimate the number of Google Meet calls happening right now globally.', flow: 'Global workforce -> % remote/hybrid -> overlapping work hours -> meeting frequency -> concurrent calls.' },
    { co: 'Meta', role: 'APM', level: 'Medium', cat: 'Product Sense', q: 'Instagram has Teen Accounts with built-in limits. How would you improve them for Indian families?', was: 'Design a parental controls system for Instagram.', flow: 'Shared phones, parents who may not use Instagram, many languages, and teens who lie about their age. Aim for a conversation, not spying.' },
    { co: 'Amazon', role: 'APM', level: 'Easy', cat: 'Execution', q: 'Amazon product reviews seem to have more fake reviews lately. How do you tackle it?', flow: 'ML detection (review patterns, timing clusters). Verified purchase badge emphasis. Reviewer reputation scores.' },
    { co: 'Flipkart', role: 'PM', level: 'Medium', cat: 'Execution', q: 'Flipkart app load time increased by 2 seconds after an update. Debug.', flow: 'Profile the app startup. Check if new SDK bloated the bundle. API response times. Image loading optimization.' },
    { co: 'Swiggy', role: 'Senior PM', level: 'Hard', cat: 'Product Sense', q: 'Design a restaurant analytics dashboard for Swiggy restaurant partners.', flow: 'Revenue trends, popular items, customer sentiment, delivery time analysis, competitor benchmarking anonymized.' },
    { co: 'Uber', role: 'Senior PM', level: 'Hard', cat: 'Execution', q: 'Uber surge pricing is causing PR backlash during emergencies. Solution?', flow: 'Cap surge during declared emergencies. Partner with emergency services. Transparent communication. Long-term: dynamic fleet positioning.' },
    { co: 'Ola', role: 'Director', level: 'Hard', cat: 'Strategy', q: 'Ola\'s founder runs a ride business, an electric scooter company and lending. How would you decide where to spend next?', was: 'Ola has ride-hailing, EVs, and fintech. How do you prioritize?', flow: 'Judge each one on market position, cash needed and what it takes to win. Rides and scooters have both lost share to rivals. Pick one to fix, one to keep steady, and one to stop funding.' },
    { co: 'PhonePe', role: 'Senior PM', level: 'Hard', cat: 'Strategy', q: 'PhonePe handles close to half of all UPI payments, but the rules aim to cap any app at 30%. How should it grow?', was: 'How should PhonePe compete with Google Pay for the next 100M users?', flow: 'More UPI volume is not the answer, and UPI earns little. Grow revenue per user: loans, insurance, investing and merchant services. Plan for the cap being enforced or delayed.' },
    { co: 'Dream11', role: 'Senior PM', level: 'Hard', cat: 'Execution', q: 'Dream11 contests are now free. How would you stop fake and duplicate accounts?', was: 'How to reduce fraud (multiple accounts) on Dream11?', flow: 'The reason to cheat has changed: from cash to brand prizes, rankings and fake ad views. Use device and behaviour signals first, and ask for ID only when someone wins something.' },
    { co: 'Lenskart', role: 'PM', level: 'Hard', cat: 'Strategy', q: 'Should Lenskart enter the hearing aids market?', flow: 'Adjacent market. Similar retail model. Aging population trend. M&A vs build. Brand extension risk assessment.' },
    { co: 'Meesho', role: 'Senior PM', level: 'Hard', cat: 'Strategy', q: 'How to build Meesho into a brand platform vs marketplace?', flow: 'Private labels vs third-party. Quality control challenges. Brand perception in Tier 2-3. Marketing investment needed.' },
    { co: 'BigBasket', role: 'PM', level: 'Hard', cat: 'Execution', q: 'Wastage of perishable goods is eating into margins. How to reduce it?', flow: 'Demand forecasting ML, dynamic pricing near expiry, partner with food banks, smaller restocking cycles, cold chain optimization.' }
];

const RECOMMENDED_BOOKS = [
    { title: '[Free] Google People + AI Guidebook', author: 'Google PAIR', url: 'https://pair.withgoogle.com/guidebook/', desc: 'Free, comprehensive guide on designing human-centered AI products.' },
    { title: '[Free] Growth.Design Case Studies', author: 'Growth.Design', url: 'https://growth.design/case-studies', desc: 'Interactive, comic-book style case studies on UX, psychology, and product growth.' },
    { title: '[Free] The Product Folks Teardowns', author: 'The Product Folks', url: 'https://www.theproductfolks.com/product-teardowns', desc: 'In-depth teardowns of Indian startups and global products. Excellent for product sense.' },
    { title: '[Free] Product School (YouTube)', author: 'Product School', url: 'https://www.youtube.com/@ProductSchoolSanFrancisco', desc: 'Hundreds of free talks and lectures from top PMs at FAANG and major startups.' },
    { title: '[Free] Lenny\'s Podcast (YouTube)', author: 'Lenny Rachitsky', url: 'https://www.youtube.com/@LennysPodcast', desc: 'In-depth interviews with world-class product leaders and growth experts.' },
    { title: '[Free] Shape Up', author: 'Ryan Singer (Basecamp)', url: 'https://basecamp.com/shapeup', desc: 'Free online book on Basecamp\'s product development methodology (6-week cycles).' },
    { title: '[Free] PM Exercises', author: 'Community', url: 'https://www.productmanagementexercises.com/', desc: 'Free community-driven collection of PM interview questions and frameworks.' },
    { title: '[Free] Lenny\'s Newsletter Archive', author: 'Lenny Rachitsky', url: 'https://www.lennysnewsletter.com/', desc: 'Wealth of free articles on growth, metrics, and strategy frameworks.' },
    { title: '[Free] Aced, formerly Exponent (YouTube)', author: 'Aced', url: 'https://www.youtube.com/@TryExponent', desc: 'Excellent mock interview recordings for product management rounds.' },
    { title: '[Free] Untools', author: 'Untools', url: 'https://untools.co/', desc: 'A free collection of thinking tools and frameworks to help you solve problems and make decisions.' }
];

const MOCK_CASES = [
    { co: 'Google', cat: 'Strategy', level: 'Hard', title: 'Google Maps offline monetization', desc: 'How would you monetize Google Maps for users who strictly use it in offline mode?' },
    { co: 'Meta', cat: 'Product Sense', level: 'Medium', title: 'Instagram Feed Algorithm shift', desc: 'Should Instagram prioritize chronological feeds or algorithmic feeds? Make a case for both and pick one.' },
    { co: 'Uber', cat: 'Strategy', level: 'Hard', title: 'Uber driver retention in Tier 2', desc: 'Driver churn in Tier-2 Indian cities is at 40% month-over-month. What data do you look at and how do you fix it?' },
    { co: 'Spotify', cat: 'Critical Thinking', level: 'Medium', title: 'Spotify Podcasts vs Music', desc: 'If podcast listening time is cannibalizing music listening time, is this a net positive or negative for Spotify?' },
    { co: 'Airbnb', cat: 'Strategy', level: 'Hard', title: 'Airbnb Host acquisition', desc: 'Design a go-to-market strategy to acquire 10,000 new hosts in a country where Airbnb is currently banned.' },
    { co: 'Netflix', cat: 'Execution', level: 'Hard', title: 'Netflix shared accounts restriction', desc: 'Netflix stopped free password sharing in 2023 and now charges for extra members. You run the next price change for extra members. Which guardrail metrics do you watch?' },
    { co: 'Amazon', cat: 'Product Sense', level: 'Medium', title: 'Amazon returns optimization', desc: 'Apparel returns on Amazon are 30%. Build a feature to cut this in half without using sizing charts.' },
    { co: 'Apple', cat: 'Product Sense', level: 'Medium', title: 'Apple Watch for the elderly', desc: 'Design an Apple Watch interface designed exclusively for users over 80 years old.' },
    { co: 'Swiggy', cat: 'Guesstimate', level: 'Hard', title: 'Swiggy Instamart dark store placement', desc: 'Estimate the number of dark stores Swiggy Instamart needs to cover all of Mumbai with 10-minute delivery.' },
    { co: 'Zomato', cat: 'Critical Thinking', level: 'Hard', title: 'Zomato Gold cannibalization', desc: 'Zomato Gold users order 3x more but cost the company money on delivery. Do we shut it down or double down?' },
    { co: 'Stripe', cat: 'Strategy', level: 'Medium', title: 'Stripe stablecoin payouts', was: 'Stripe crypto payouts', desc: 'Stripe owns Bridge, a company that moves money with stablecoins (digital tokens meant to stay at one dollar). Should every merchant be able to take payouts this way? Walk through the risks and rewards.' },
    { co: 'Flipkart', cat: 'Execution', level: 'Medium', title: 'Flipkart vernacular adoption', desc: 'We launched Flipkart in Hindi, but adoption is only 2%. Why? How do you investigate?' },
    { co: 'Cred', cat: 'Strategy', level: 'Hard', title: 'Cred monetization beyond credit cards', desc: 'CRED earns from payments, loans and brand partners. Suppose fees on credit card payments drop to zero because of a new rule. How does CRED survive?' },
    { co: 'PhonePe', cat: 'Product Sense', level: 'Medium', title: 'PhonePe insurance cross-sell', desc: 'Design a user journey to cross-sell health insurance to someone who just paid their electricity bill.' },
    { co: 'Paytm', cat: 'Product Sense', level: 'Easy', title: 'Paytm Soundbox v2', desc: 'Paytm\'s Soundbox announces payments out loud, and some models take cards. What should the next version do? It has to stay cheap to make.' },
    { co: 'LinkedIn', cat: 'Critical Thinking', level: 'Hard', title: 'LinkedIn Feed pollution', desc: 'Users complain the feed is \'too much like Facebook\'. If you suppress non-professional content, engagement drops 15%. What do you do?' },
    { co: 'WhatsApp', cat: 'Execution', level: 'Medium', title: 'WhatsApp business spam', desc: 'Users are blocking WhatsApp Business accounts at a high rate. How do you distinguish between spam and legitimate promotions?' },
    { co: 'Match Group', cat: 'Product Sense', level: 'Medium', title: 'Tinder for professional networking', desc: 'Design an app that uses Tinder\'s swipe mechanics for finding co-founders.' },
    { co: 'Slack', cat: 'Product Sense', level: 'Hard', title: 'Slack alert fatigue', desc: 'Enterprise users receive 500+ pings a day. Design an AI triage system for Slack notifications.' },
    { co: 'Zoom', cat: 'Strategy', level: 'Hard', title: 'Zoom growth after the pandemic', was: 'Zoom post-pandemic growth', desc: 'Zoom\'s growth slowed sharply after the pandemic. It now also sells phone systems, contact centre software and AI tools. Where should its next growth come from?' },
    { co: 'Duolingo', cat: 'Strategy', level: 'Medium', title: 'Duolingo monetization', desc: 'Subscriptions bring in more than 80% of Duolingo\'s revenue, and ads about 7%. Most learners never pay. How would you earn more from free users without making the free app worse?' },
    { co: 'Canva', cat: 'Product Sense', level: 'Medium', title: 'Canva collaborative video', desc: 'Design a multi-player video editing experience for non-designers.' },
    { co: 'Notion', cat: 'Execution', level: 'Hard', title: 'Notion offline mode', desc: 'Notion took years to add offline mode, and you still choose pages to keep on each device. Why was it hard to build, and what would you improve next?' },
    { co: 'Figma', cat: 'Critical Thinking', level: 'Hard', title: 'Figma design to code', desc: 'AI tools, including Figma\'s own, can now turn a design or a prompt into working code. Does this shrink the job market for front-end developers or grow it? What should Figma do?' },
    { co: 'Discord', cat: 'Product Sense', level: 'Medium', title: 'Discord onboarding for non-gamers', desc: 'Design a frictionless onboarding experience for a study group trying to use Discord for the first time.' },
    { co: 'Twitch', cat: 'Critical Thinking', level: 'Hard', title: 'Twitch creator burnout', desc: 'Top streamers are burning out. If you limit stream hours, they move to YouTube. How do you protect creator health while maintaining platform dominance?' },
    { co: 'Roblox', cat: 'Execution', level: 'Hard', title: 'Roblox virtual economy inflation', desc: 'Robux are losing value in secondary markets. How do you stabilize a virtual economy?' },
    { co: 'TikTok', cat: 'Product Sense', level: 'Medium', title: 'TikTok shop conversion', desc: 'TikTok Shop has checkout inside the app, but many viewers still leave to buy on Amazon. How would you win them back?' },
    { co: 'Bumble', cat: 'Strategy', level: 'Hard', title: 'Bumble after "women first"', was: 'Bumble male user engagement', desc: 'In August 2026 Bumble dropped the rule that women send the first message. That rule was its whole identity, and paying users had been falling. What should make Bumble different now?' },
    { co: 'DoorDash', cat: 'Critical Thinking', level: 'Medium', title: 'DoorDash driver tipping', desc: 'If you prompt for tips before delivery, service suffers. If you prompt after, tip rates drop 40%. What is the optimal tipping UX?' },
    { co: 'Zerodha', cat: 'Product Sense', level: 'Medium', title: 'US stocks on Zerodha', was: 'Fractional investing in India', desc: 'In October 2026 Zerodha opened US stocks to some users, with investments from $1. How would you bring in first-time global investors safely, within the RBI\'s LRS rules for sending money abroad?' },
    { co: 'Meesho', cat: 'Strategy', level: 'Hard', title: 'Meesho logistics', desc: 'Meesho built its own logistics network, Valmo, which connects many small delivery companies. By mid-2025 it carried more than 60% of Meesho\'s orders. Should it aim for close to 100%, or keep outside partners?' },
    { co: 'Zepto', cat: 'Guesstimate', level: 'Medium', title: 'Zepto Cafe scaling', desc: 'Estimate the daily revenue from Zepto Cafe across all operational dark stores in India.' },
    { co: 'Nykaa', cat: 'Strategy', level: 'Medium', title: 'Nykaa B2B expansion', desc: 'Nykaa runs Superstore, an app where small beauty shops buy stock in bulk. Should it keep investing in it?' },
    { co: 'MakeMyTrip', cat: 'Product Sense', level: 'Easy', title: 'Group travel feature', desc: 'Design a shared itinerary planning and split-payment feature for group vacations on MakeMyTrip.' },
    { co: 'Licious', cat: 'Strategy', level: 'Hard', title: 'Licious plant-based meat', desc: 'Licious launched a plant-based brand, UnCrave, in 2022. How would you decide whether to grow it, keep it small, or close it?' },
    { co: 'Groww', cat: 'Critical Thinking', level: 'Medium', title: 'Groww Gen Z acquisition', desc: 'Gen Z users are investing via crypto apps rather than traditional mutual funds. How does Groww acquire this demographic without offering crypto?' },
    { co: 'Spotify', cat: 'Product Sense', level: 'Medium', title: 'Spotify concert discovery', desc: 'Design a feature on Spotify to increase ticket sales for local, independent artists.' },
    { co: 'YouTube', cat: 'Strategy', level: 'Hard', title: 'YouTube Shorts monetization', desc: 'YouTube Shorts views are exploding, but ad revenue per minute is lower than long-form. How do you close the gap without ruining the UX?' },
    { co: 'Oyo', cat: 'Execution', level: 'Hard', title: 'Oyo quality control', desc: 'Customer complaints about hygiene in Oyo Townhouses have spiked by 20% in the last month. How do you investigate and solve this?' },
    { co: 'Blinkit', cat: 'Product Sense', level: 'Easy', title: 'Blinkit print service', desc: 'Blinkit prints your documents and delivers them in about 10 minutes. How would you improve this for college students?' },
    { co: 'Cred', cat: 'Critical Thinking', level: 'Hard', title: 'Cred coin inflation', desc: 'Users complain that Cred coins are useless because rewards cost too much and are always sold out. How do you fix the economy?' },
    { co: 'Netflix', cat: 'Strategy', level: 'Medium', title: 'Netflix sports streaming', desc: 'Netflix now streams some live sport, such as NFL games and WWE. Should it bid for a full season of a big league like the IPL or the Premier League?' },
    { co: 'Google Pay', cat: 'Product Sense', level: 'Medium', title: 'Google Pay split expenses', desc: 'Design an improved expense splitting feature for Google Pay tailored for roommates.' },
    { co: 'Apple', cat: 'Strategy', level: 'Hard', title: 'Apple Services bundle', desc: 'If Apple wanted to create an "Apple Prime" bundle that includes hardware upgrades, how should they price and structure it?' },
    { co: 'MakeMyTrip', cat: 'Execution', level: 'Medium', title: 'MakeMyTrip flight cancellations', desc: 'During peak fog season in Delhi, flight cancellations surge. Build a proactive communication and rebooking flow for affected users.' },
    { co: 'LinkedIn', cat: 'Product Sense', level: 'Hard', title: 'LinkedIn creator earnings', was: 'LinkedIn creator mode', desc: 'Design a feature that helps experts earn money from their audience directly on LinkedIn.' },
    { co: 'Paytm', cat: 'Critical Thinking', level: 'Hard', title: 'Paytm wallet vs UPI', desc: 'Paytm\'s wallet was tied to its payments bank, which lost its licence in April 2026. Most people now pay with UPI. Should Paytm bring the wallet back? If so, for what?' },
    { co: 'Zepto', cat: 'Strategy', level: 'Medium', title: 'Zepto white-label products', desc: 'Zepto already sells its own brands next to other companies\' products. How far should it push them to improve margins?' },
    { co: 'Myntra', cat: 'Product Sense', level: 'Medium', title: 'Myntra virtual try-on', desc: 'Design an AR-based virtual try-on feature for sneakers on Myntra.' },
    { co: 'Duolingo', cat: 'Execution', level: 'Easy', title: 'Duolingo streak loss', desc: 'When users lose a 100+ day streak, churn probability spikes to 80%. Design an intervention to retain them without undermining the streak mechanic.' },
    { co: 'Razorpay', cat: 'Strategy', level: 'Hard', title: 'Razorpay offline POS', desc: 'Razorpay bought Ezetap in 2022 and now runs Razorpay POS for shops. It is still much smaller than Pine Labs. How should it catch up?' },
    { co: 'Swiggy', cat: 'Strategy', level: 'Hard', title: 'Swiggy Genie shutdown', was: 'Swiggy Genie optimization', desc: 'In 2025 Swiggy closed Genie, which picked up and dropped things for you across the city, to focus on Instamart. Was that the right decision? What would have to be true to bring it back?' },
    { co: 'Amazon', cat: 'Critical Thinking', level: 'Medium', title: 'Amazon Prime delivery speed', desc: 'Amazon now delivers some orders within minutes in parts of India, through Amazon Now. Is faster delivery worth billions, or do shoppers care more about price and choice?' },
    { co: 'ClearTrip', cat: 'Guesstimate', level: 'Medium', title: 'ClearTrip corporate bookings', desc: 'Estimate the total value of domestic corporate flight bookings handled by ClearTrip annually.' },
    { co: 'Discord', cat: 'Product Sense', level: 'Medium', title: 'Discord server discovery', desc: 'Design a better discovery mechanism for users to find niche, high-quality Discord servers.' },
    { co: 'Tinder', cat: 'Critical Thinking', level: 'Hard', title: 'Tinder algorithm transparency', desc: 'Some users think they are "shadowbanned". Tinder says it stopped using an Elo score in 2019. How much should it tell people about why they are shown, or not shown, to others?' },
    { co: 'Notion', cat: 'Strategy', level: 'Medium', title: 'Notion enterprise sales', desc: 'How should Notion transition from a bottoms-up PLG (Product-Led Growth) motion to an enterprise top-down sales motion in India?' },
    { co: 'WhatsApp', cat: 'Product Sense', level: 'Easy', title: 'WhatsApp event planning', desc: 'WhatsApp groups already have events where people can reply yes or no. How would you improve them for planning a full trip or a wedding?' },
    { co: 'Ola', cat: 'Execution', level: 'Hard', title: 'Ola driver cancellations', desc: 'Drivers are cancelling rides if the destination is inconvenient, leading to poor rider UX. How do you solve this systemically?' },
    { co: 'Flipkart', cat: 'Strategy', level: 'Medium', title: 'Flipkart quick commerce', desc: 'Flipkart Minutes passed 1,000 small warehouses in 2026, but Blinkit has more. Should it keep opening in big cities or move to smaller towns?' },
    { co: 'Licious', cat: 'Critical Thinking', level: 'Medium', title: 'Licious subscription model', desc: 'Suppose Licious sells a membership with free delivery. How would you find out if it makes members buy more, or only gives away delivery fees they were already paying?' },
    { co: 'Canva', cat: 'Product Sense', level: 'Medium', title: 'Canva AI presentation builder', desc: 'Canva can already make a presentation from a prompt. How would you make people keep what it makes and present it, instead of starting again?' },
    { co: 'Slack', cat: 'Execution', level: 'Hard', title: 'Slack search degradation', desc: 'Search latency on Slack has increased from 200ms to 2s for large enterprise workspaces. Walk me through your triage.' },
    { co: 'Uber', cat: 'Strategy', level: 'Hard', title: 'Uber intercity expansion', desc: 'In March 2026 Uber began selling intercity bus tickets in India through AbhiBus. What would you do next to win in this market?' },
    { co: 'Twitch', cat: 'Critical Thinking', level: 'Medium', title: 'Twitch exclusive contracts', desc: 'In 2023 Twitch let most streamers go live on other sites at the same time. Should it still pay top streamers to stay only on Twitch?' },
    { co: 'UrbanCompany', cat: 'Product Sense', level: 'Medium', title: 'UrbanCompany beauty services', desc: 'Design a subscription package for UrbanCompany salon-at-home services targeting working professionals.' },
    { co: 'Bumble', cat: 'Strategy', level: 'Medium', title: 'Bumble BFF expansion', desc: 'How should Bumble make money from BFF, its app for finding friends? People are less willing to pay to find friends than to find a partner.' }
];

const INTERVIEW_BANK = [
    { cat: 'Product Sense', q: 'How would you improve Google Maps for a daily commuter in Bengaluru?', hint: 'Clarify commuter type (2-wheeler vs car). Identify pain points (flooding, traffic unpredictability, narrow lanes). Propose features (e.g., 2-wheeler specific routing, hyper-local weather alerts).' },
    { cat: 'Product Sense', q: 'Design an AI feature for Swiggy Instamart.', hint: 'Goal: Increase AOV or order frequency. Idea: AI-generated "forget-me-not" carts based on past purchase frequency, or recipe-based one-click ingredients.' },
    { cat: 'Execution & Metrics', q: 'DAU on our core feature dropped 15% overnight. Walk me through your debugging process.', hint: '1. Verify data pipeline. 2. Is it systematic (iOS/Android, specific region)? 3. Internal factors (bad release, server outage)? 4. External factors (competitor launch, holiday).' },
    { cat: 'Execution & Metrics', q: 'Given a choice between a 10% increase in Conversion or a 10% increase in Retention, which do you prioritize?', hint: 'Retention. Why? Compounding effect over time. A leaking bucket (bad retention) makes acquisition/conversion efforts useless.' },
    { cat: 'AI Specific', q: 'Our LLM-based customer support bot is giving incorrect answers 10% of the time, causing escalations. How do you handle this?', hint: 'Do not throw the bot away. First sort the wrong answers by topic. Send risky topics (refunds, complaints) to a person for now. Then fix the causes: missing or old help pages, the wrong page being found, or unclear instructions. Do not rely on the model saying how sure it is. Test each fix on the same set of questions.' },
    { cat: 'Guesstimate', q: 'Estimate the number of cups of tea sold at tapris (tea stalls) in India daily.', hint: 'Top-down: Total population (1.4B) -> Adult/working population -> Tea drinkers -> Cups per day. Bottom-up: Number of stalls -> Average customers per stall per day.' },
    { cat: 'Behavioral', q: 'Tell me about a time you had to convince an engineer to build something they disagreed with.', hint: 'Use STAR format. Emphasize that you used data/user feedback to align them on the *why*, not just the *what*.' }
];

// Skill checks: 3 levels (basics, applied, advanced), 4 questions each. The right answer is listed
// first here; the app shuffles the order it shows. `why` appears after the learner answers.
const SKILL_QUIZZES = {
    jtbd: {
        1: [
            {"q":"What is a \"job\" in jobs to be done?","options":["The progress someone wants to make in a situation","The profession of the target customer","A feature the customer has requested","A task on the product team's backlog"],"answer":0,"why":"A job describes the outcome people want, so it stays true even when the products change."},
            {"q":"Someone pays their card bill in an app because it makes them feel in control of money. What kind of job is that?","options":["Emotional","Functional","Social","Technical"],"answer":0,"why":"Paying the bill is the functional job. Feeling in control is the emotional one."},
            {"q":"Which sentence is written as a job?","options":["When I land in a new city, I want to reach my hotel without haggling","As a 25 to 34 year old, I use taxis twice a week","Users want a dark mode in the app","We should add airport pickup by March"],"answer":0,"why":"It names the situation and the progress wanted, and no solution."},
            {"q":"In jobs to be done, who competes with a meal delivery app?","options":["Anything that gets dinner sorted, including cooking or skipping it","Only other delivery apps in the same city","Only restaurants that deliver by themselves","Only apps with a similar price"],"answer":0,"why":"People compare every way of getting the job done, not only similar products."}
        ],
        2: [
            {"q":"Which interview question best uncovers a job?","options":["Walk me through the last time you did this, step by step","Would you use a feature that did this for you?","How much would you pay for this product?","Which of these three designs do you prefer?"],"answer":0,"why":"Real past behaviour is more reliable than guesses about the future."},
            {"q":"Users ask for an \"export to Excel\" button. What do you do first?","options":["Ask what they do with the file once they have it","Build it, because they asked for it directly","Decline it, because it is not on the roadmap","Run a survey on file formats"],"answer":0,"why":"They may need to share a report or check a total. Knowing the job can reveal a better answer."},
            {"q":"What are the four forces that shape a switch to a new product?","options":["Push, pull, anxiety and habit","Reach, impact, confidence and effort","Price, place, product and promotion","Awareness, interest, desire and action"],"answer":0,"why":"Problems push and new benefits pull. Anxiety and habit hold people back."},
            {"q":"A budgeting app has many sign-ups but few people switch from spreadsheets. Which force is the likeliest blocker?","options":["Habit and worry about moving their data","Lack of push, since spreadsheets are perfect","Too much pull from the new app","The size of the market"],"answer":0,"why":"People signed up, so interest exists. Moving years of data and routines is the hard part."}
        ],
        3: [
            {"q":"Two groups use the same notes app: students cramming and managers preparing for meetings. How should you segment?","options":["By the job, since each needs different things to go well","By age, since it predicts behaviour","By device, since it is easy to measure","Not at all, since the product is the same"],"answer":0,"why":"Groups with different jobs judge success differently, even inside one product."},
            {"q":"Which is the best success measure for the job \"keep my family updated while I travel\"?","options":["Share of trips where family got an update without asking","Number of messages sent per user per day","Average session length during a trip","Number of photo filters used"],"answer":0,"why":"It measures whether the job was done. The others only measure activity."},
            {"q":"A job statement says \"help users use our AI assistant every day\". What is wrong with it?","options":["It describes what the company wants, not the user's progress","It is too short to be useful","It should name a competitor","It needs a deadline"],"answer":0,"why":"No one wakes up wanting to use an assistant. They want something finished."},
            {"q":"When is jobs to be done a weak tool?","options":["Choosing between two button labels on one screen","Finding out why customers leave","Deciding which market to enter","Understanding what a product replaces"],"answer":0,"why":"It explains why people choose products. For small design choices, test the design."}
        ]
    },
    prd: {
        1: [
            {"q":"What should a PRD start with?","options":["The user problem and why it matters now","The list of screens to design","The database tables needed","The launch announcement"],"answer":0,"why":"If people disagree on the problem, everything after it will be argued over."},
            {"q":"Why include a \"not doing\" section?","options":["It stops scope growing and sets expectations early","It makes the document look complete","It lists bugs the team will ignore","It is required by most legal teams"],"answer":0,"why":"Writing down what is out of scope is the cheapest time to have that argument."},
            {"q":"Which is a useful success metric for a new reorder button?","options":["Share of returning customers who reorder within 7 days","Number of people who like the design","Number of times the page is loaded","Lines of code shipped"],"answer":0,"why":"It ties to the behaviour the feature is meant to change."},
            {"q":"Who is a PRD for?","options":["Everyone who builds, tests, sells or supports the change","Only the engineers","Only senior leaders","Only the person who wrote it"],"answer":0,"why":"Design, engineering, data, support and marketing all plan from the same document."}
        ],
        2: [
            {"q":"Which requirement is easiest to build and test?","options":["Search shows results within 1 second for 95% of queries","Search should feel fast and modern","Search must be better than competitors","Search needs to delight users"],"answer":0,"why":"It can be measured, so everyone knows when it is done."},
            {"q":"What belongs in a PRD for an AI feature that a normal PRD might skip?","options":["What happens when the model is wrong or unsure","The company mission statement","The full training code","A list of every AI vendor"],"answer":0,"why":"Models fail in ways users notice, so the fallback is part of the product."},
            {"q":"An engineer says a requirement will take 6 weeks, not 1. What is the best next step?","options":["Ask which part is costly and look for a smaller version","Keep the date and ask the team to work faster","Remove the feature without telling anyone","Rewrite the PRD in more detail"],"answer":0,"why":"Often one edge case causes most of the cost, and it can wait."},
            {"q":"Which is a guardrail for a feature that sends more notifications?","options":["Share of users who turn notifications off","Number of notifications sent","Number of notification types","Time taken to build it"],"answer":0,"why":"Sends will go up by design. The risk is annoying people into leaving."}
        ],
        3: [
            {"q":"You have weak evidence that the problem is real. What should the PRD ask for?","options":["A small test that would prove or disprove it","The full build, to save time later","A larger team to cover the risk","A longer document with more detail"],"answer":0,"why":"Spend little until you know. A test plan is a valid outcome of a PRD."},
            {"q":"Two teams read the same requirement differently after launch. What would have helped most?","options":["Concrete examples of input and expected result","A longer introduction","More sign-offs before work began","A stricter document template"],"answer":0,"why":"Examples expose different readings before anything is built."},
            {"q":"For an AI summary feature, which launch rule is strongest?","options":["At least 90% of 200 test summaries rated accurate, none harmful","The team agrees that the summaries look good","The model is the newest one available","The demo went well with leadership"],"answer":0,"why":"A set test and a clear bar can be repeated each time the model or prompt changes."},
            {"q":"When should you stop updating a PRD?","options":["When the decision is made and later learning lives elsewhere","As soon as engineering starts","Never, it must match the product forever","When it reaches ten pages"],"answer":0,"why":"Update it while decisions change during the build. After launch, results belong in a review."}
        ]
    },
    northstar: {
        1: [
            {"q":"What does a North Star metric measure?","options":["The core value users get from the product","The amount of money raised","The number of features shipped","The number of employees"],"answer":0,"why":"It shows whether the product does its main job for people."},
            {"q":"Which is the best North Star for a music streaming service?","options":["Time spent listening per week","Number of app downloads","Number of songs in the catalogue","Number of support tickets"],"answer":0,"why":"Listening is the value. Downloads do not show that anyone listens."},
            {"q":"What is a guardrail metric?","options":["A number that must not get worse while you improve another","The most important number in the company","A target set by a regulator","A metric used only for security"],"answer":0,"why":"It protects you from winning on one number while damaging something else."},
            {"q":"Which of these is an input metric for a food delivery app?","options":["Number of restaurants open at dinner time","Yearly revenue","Company valuation","Total profit"],"answer":0,"why":"The team can change it directly, and it leads to more orders."}
        ],
        2: [
            {"q":"A team raises daily sign-ups by 40%, but weekly active users stay flat. What does that suggest?","options":["New users are not reaching the value of the product","The product has reached everyone","The analytics must be wrong","The North Star should be sign-ups"],"answer":0,"why":"People arrive and leave. Look at onboarding and who is being attracted."},
            {"q":"Why is revenue often a poor North Star?","options":["It moves late and can rise while users get less value","It is hard to measure","It is not important to the business","It changes too quickly"],"answer":0,"why":"Raising prices can lift revenue this month and drive people away next quarter."},
            {"q":"You shorten the checkout to raise conversion. Which guardrail fits best?","options":["Rate of wrong addresses and failed deliveries","Number of visitors to the home page","Number of products listed","Time spent reading reviews"],"answer":0,"why":"Fewer steps can mean more mistakes, which show up after the order."},
            {"q":"Which is a vanity metric?","options":["Total registered users since launch","Share of users active each week","Orders per active customer","Share of new users who return in week 4"],"answer":0,"why":"It can only go up, so it tells you nothing about how you are doing now."}
        ],
        3: [
            {"q":"A marketplace's North Star is completed bookings. Cancellations by hosts are rising. What is the best change?","options":["Count only bookings that end in a completed stay","Switch to number of searches","Drop the metric and use revenue","Keep it, because bookings are still growing"],"answer":0,"why":"The metric should capture value delivered. A cancelled stay has none."},
            {"q":"When should a company change its North Star?","options":["When the main value it gives users has changed","Every quarter, to stay fresh","Whenever a target is missed","When a new leader joins"],"answer":0,"why":"Changing it to hide a bad result removes the reason to have one."},
            {"q":"For an AI writing assistant, which North Star is hardest to game?","options":["Drafts that users keep and send","Number of words generated","Number of prompts entered","Minutes with the app open"],"answer":0,"why":"Bad output can raise words and prompts. Keeping a draft shows it was useful."},
            {"q":"Two teams each improve their own metric, but the North Star does not move. What is likely?","options":["Their metrics are not real drivers of the North Star","The North Star is broken","Both teams reported false results","More teams are needed"],"answer":0,"why":"Check whether a change in each input has ever moved the output."}
        ]
    },
    abtesting: {
        1: [
            {"q":"Why are users assigned to versions at random?","options":["So the groups differ only in the version they see","So each user sees both versions","So the test finishes faster","So the results stay secret"],"answer":0,"why":"Random groups let you link the difference in results to the change."},
            {"q":"What should you decide before a test starts?","options":["The main metric and how many users you need","Which version will win","The date of the celebration","The names of the users"],"answer":0,"why":"Choosing them afterwards makes it easy to fool yourself."},
            {"q":"What does a p-value below 0.05 tell you?","options":["A gap this large would be unlikely if nothing had changed","The new version is 95% likely to be better","The change will earn 5% more","The test had enough users"],"answer":0,"why":"It is about how surprising the data is, not the chance that you are right."},
            {"q":"What is the control group?","options":["Users who see the current version","Users who control the test","Users who asked for the change","The team running the test"],"answer":0,"why":"It shows what would have happened without the change."}
        ],
        2: [
            {"q":"After 2 days your 2 week test shows a big win. What should you do?","options":["Keep it running to the planned end","Ship it now, before it changes","Stop it and test something else","Double the traffic and stop tomorrow"],"answer":0,"why":"Early results swing a lot. Stopping at a good moment gives false wins."},
            {"q":"You expect a very small improvement. What does that do to the test?","options":["It needs many more users","It needs fewer users","It removes the need for a control","It makes the result certain"],"answer":0,"why":"Small effects are hard to tell apart from noise."},
            {"q":"A test shows more clicks but fewer purchases. What do you do?","options":["Do not ship it, and find out why buyers drop","Ship it, because clicks are up","Report only the clicks","Run it again until purchases rise"],"answer":0,"why":"Clicks matter only if they lead to the result you care about."},
            {"q":"You compare 20 metrics and one is significant. How should you treat it?","options":["As a possible fluke to test again","As proof that the change works","As the new main metric","As an error in the data"],"answer":0,"why":"With 20 checks at the 5% level, about one false alarm is expected."}
        ],
        3: [
            {"q":"You test a new pricing rule for drivers in one city, and riders share the same drivers. What is the problem?","options":["One group's change affects the other group","There are too many users","The metric is too simple","Drivers cannot be tested"],"answer":0,"why":"This is interference. Compare whole cities or time slots instead of people."},
            {"q":"A redesign wins in week 1, then the gap fades. What is the likeliest cause?","options":["People tried it because it was new","The control got better","The sample was too large","Users forgot the old design"],"answer":0,"why":"This is the novelty effect. Look at new users, or run the test for longer."},
            {"q":"Your 50/50 test ends with 52,000 users in one group and 48,000 in the other. What do you do first?","options":["Investigate the split before reading any result","Ignore it, because it is close to 50/50","Remove 4,000 users at random","Report the result with a note"],"answer":0,"why":"At this size the gap is not chance. Something is dropping users from one group."},
            {"q":"When is an A/B test the wrong tool?","options":["A legal change that must ship to everyone","Choosing between two onboarding flows","Checking a new ranking model","Comparing two subject lines"],"answer":0,"why":"If the answer cannot change what you do, there is nothing to test."}
        ]
    },
    design: {
        1: [
            {"q":"What is the first step in solving a design problem?","options":["Understand who has the problem and when","Pick the colours","Copy the leading competitor","Draw the final screens"],"answer":0,"why":"A good solution to the wrong problem does not help anyone."},
            {"q":"Why sketch several ideas before choosing one?","options":["The first idea is rarely the best one","It uses up the design budget","Leaders like long documents","It avoids talking to users"],"answer":0,"why":"Comparing options shows what each one gives up."},
            {"q":"How many people do you usually need in a first usability test to find most of the obvious problems?","options":["About five","About fifty","About five hundred","Everyone who uses the product"],"answer":0,"why":"The same big problems show up again and again after a few people."},
            {"q":"Which is the clearest label for a button that sends money?","options":["Send ₹500","Submit","OK","Continue"],"answer":0,"why":"It says exactly what will happen, so there is no surprise."}
        ],
        2: [
            {"q":"In a test, users keep missing the \"Save\" button. What do you change?","options":["Its place or look, so it is where people expect it","The help page, to explain where it is","The test, to use smarter people","Nothing, they will learn"],"answer":0,"why":"When several people make the same mistake, the design is the cause."},
            {"q":"A form asks for 12 fields and many people leave. What do you try first?","options":["Remove or delay the fields you do not need yet","Add a progress bar and keep all 12","Make the text smaller to fit","Offer a discount to finish"],"answer":0,"why":"The easiest field to fill in is one that is not there."},
            {"q":"What should an empty screen tell a new user?","options":["What will appear here and how to start","That there is no data","An error code","The history of the company"],"answer":0,"why":"It is often the first thing people see, so use it to guide them."},
            {"q":"Which is the best error message for a declined payment?","options":["Your bank declined this card. Try another card or UPI","Error 402","Oops! Something went wrong","Invalid input"],"answer":0,"why":"It says what happened and what to do next."}
        ],
        3: [
            {"q":"An AI feature is right 85% of the time. Which design fits best?","options":["Show a suggestion the user can edit or reject","Apply it automatically without saying so","Hide it until it reaches 100%","Show only a confidence score"],"answer":0,"why":"With 15% mistakes, the person needs an easy way to catch and fix them."},
            {"q":"Power users want more options, new users feel lost. What is a good approach?","options":["Keep the main path simple and put extras one step away","Show everything and add a tutorial","Remove the advanced options","Build two separate products"],"answer":0,"why":"This is progressive disclosure: show what most people need first."},
            {"q":"When should you ask someone to confirm an action?","options":["When it cannot be undone","Every time they press a button","Never, it slows people down","Only on mobile"],"answer":0,"why":"If everything asks for confirmation, people stop reading. Offer undo where you can."},
            {"q":"Users say they love a prototype but none of them finish the task. Which do you trust?","options":["What they did","What they said","The average of both","Neither"],"answer":0,"why":"People are polite. Behaviour shows whether the design works."}
        ]
    },
    sql: {
        1: [
            {"q":"Which clause filters rows before they are grouped?","options":["WHERE","HAVING","ORDER BY","LIMIT"],"answer":0,"why":"WHERE works on rows. HAVING works on groups after GROUP BY."},
            {"q":"You want every customer, including those with no orders. Which join from customers to orders?","options":["LEFT JOIN","INNER JOIN","CROSS JOIN","SELF JOIN"],"answer":0,"why":"A LEFT JOIN keeps all rows from the first table and fills gaps with NULL."},
            {"q":"What does COUNT(DISTINCT user_id) return?","options":["The number of different users","The number of rows","The highest user id","The number of empty ids"],"answer":0,"why":"One user with ten orders is counted once."},
            {"q":"What does GROUP BY city do in a query with COUNT(*)?","options":["Returns one row per city with its count","Sorts rows by city","Removes cities with one row","Joins the city table"],"answer":0,"why":"Each group becomes one row in the result."}
        ],
        2: [
            {"q":"How do you keep only cities with more than 100 orders?","options":["HAVING COUNT(*) > 100","WHERE COUNT(*) > 100","LIMIT 100","ORDER BY COUNT(*) > 100"],"answer":0,"why":"The count exists only after grouping, so HAVING is needed."},
            {"q":"After joining orders to order_items, total revenue doubles. Why?","options":["Each order now repeats once per item","The currency changed","The join removed some orders","SUM counts NULL twice"],"answer":0,"why":"Summing an order-level amount after a one-to-many join counts it several times."},
            {"q":"How do you find rows where the phone number is missing?","options":["WHERE phone IS NULL","WHERE phone = NULL","WHERE phone = 0","WHERE phone LIKE NULL"],"answer":0,"why":"NULL means unknown, so comparing with = never returns true."},
            {"q":"Why use a CTE (WITH ...)?","options":["To split a long query into named, readable steps","To make every query run faster","To save the result forever","To allow more than one join"],"answer":0,"why":"It helps people read and check the logic. It does not promise speed."}
        ],
        3: [
            {"q":"You need each user's latest order only. Which approach works?","options":["ROW_NUMBER() per user by date descending, then keep 1","GROUP BY user_id with SELECT *","ORDER BY date DESC LIMIT 1","DISTINCT user_id, order_id"],"answer":0,"why":"The window function ranks orders inside each user. LIMIT 1 returns one order in total."},
            {"q":"What does SUM(amount) OVER (ORDER BY day) give you?","options":["A running total by day","One total for all days","The average per day","The amount for the last day only"],"answer":0,"why":"With ORDER BY inside OVER, the sum grows row by row."},
            {"q":"WHERE o.status = 'paid' is added after a LEFT JOIN to orders o. What happens?","options":["Customers without orders disappear","Nothing changes","All customers show as paid","The query fails"],"answer":0,"why":"For them o.status is NULL, so the filter drops them. Put the condition in ON."},
            {"q":"What do you need to calculate day 7 retention?","options":["Each user's first day and whether they were active 7 days later","Total users today and 7 days ago","The average session length over 7 days","The number of sign-ups each week"],"answer":0,"why":"Retention follows the same people from their own start date."}
        ]
    },
    cohort: {
        1: [
            {"q":"What is a cohort?","options":["A group of users who share a start time or trait","All users of the product","Users who pay the most","A random sample of users"],"answer":0,"why":"Following one group over time shows changes that totals hide."},
            {"q":"In a retention table, what does each row usually show?","options":["One sign-up group over time","One feature","One day of the week","One single user"],"answer":0,"why":"Read across a row to see how many of that group come back."},
            {"q":"100 people join in March and 30 are active in month 3. What is month 3 retention?","options":["30%","70%","3%","33%"],"answer":0,"why":"30 of the original 100 are still active."},
            {"q":"Why can total active users grow while the product gets worse?","options":["New sign-ups can hide people leaving","Totals are always wrong","Active users never leave","Old users count twice"],"answer":0,"why":"Growth in new users can cover a leak for a while."}
        ],
        2: [
            {"q":"A retention curve drops, then stays flat at 25%. What does that mean?","options":["About a quarter of users found lasting value","The product will reach zero soon","Tracking stopped working","75% of users will return later"],"answer":0,"why":"A flat curve is a good sign. Next, raise the level where it flattens."},
            {"q":"Retention of the June cohort is much better than May's. What do you check first?","options":["What changed for new users in June","Whether the total number of users rose","Whether May had more days","The weather in June"],"answer":0,"why":"Look for changes in the product, in marketing sources or in tracking."},
            {"q":"Which split is most useful to find out why people stay?","options":["By what they did in their first week","By the first letter of their name","By screen brightness","By user id"],"answer":0,"why":"Early actions linked to staying suggest what onboarding should encourage."},
            {"q":"Which retention window fits a tax filing app?","options":["Yearly","Daily","Hourly","Weekly"],"answer":0,"why":"Match the window to how often people need the product."}
        ],
        3: [
            {"q":"Users who add 5 friends stay longer. What should you conclude?","options":["It may be a cause, so test it","Adding friends causes staying","Everyone must add 5 friends","Friends have no effect"],"answer":0,"why":"Keen users may both add friends and stay. An experiment can tell the difference."},
            {"q":"The newest cohorts look worse only in their latest month. What is likely?","options":["That month is not finished yet","The product broke for new users","Old users left","The cohorts are too large"],"answer":0,"why":"Incomplete periods always look low. Leave them out or mark them."},
            {"q":"Revenue retention is 110% while user retention is 80%. How is that possible?","options":["Those who stayed spend more than those who left","One of the numbers must be wrong","10% of users were counted twice","New customers are included"],"answer":0,"why":"Upgrades from remaining customers can outweigh the revenue lost."},
            {"q":"Discount shoppers have half the retention of others. What does that suggest?","options":["Discounts attract people with a weaker need","Discounts should be doubled","Retention is not affected by price","All discounts should stop today"],"answer":0,"why":"Compare what each group is worth over time before changing the spend."}
        ]
    },
    prioritize: {
        1: [
            {"q":"What do the letters in RICE stand for?","options":["Reach, impact, confidence, effort","Risk, income, cost, estimate","Research, ideas, code, evaluate","Revenue, interest, customers, engineers"],"answer":0,"why":"Score = reach times impact times confidence, divided by effort."},
            {"q":"In a value and effort grid, what do you usually do first?","options":["High value, low effort","High value, high effort","Low value, low effort","Low value, high effort"],"answer":0,"why":"Quick wins give value soon and build trust."},
            {"q":"What does \"Won't have\" mean in MoSCoW?","options":["Agreed not to do it this time","Impossible to build","Rejected forever","Forgotten by the team"],"answer":0,"why":"It is a clear decision for this release and can be looked at again later."},
            {"q":"Why is confidence part of the RICE score?","options":["To lower the score of ideas based on guesses","To reward the most senior person's idea","To measure team morale","To predict the launch date"],"answer":0,"why":"It stops an exciting guess from beating a proven need."}
        ],
        2: [
            {"q":"An idea reaches 1,000 users, impact 2, confidence 50%, effort 4. What is its RICE score?","options":["250","500","4,000","125"],"answer":0,"why":"1,000 x 2 x 0.5 / 4 = 250."},
            {"q":"A big customer demands a feature no one else needs. What is the best first step?","options":["Find the need behind it and see who else shares it","Build it at once to keep them","Say no without explaining","Add it to the backlog and forget it"],"answer":0,"why":"The need may be common even if the request is unusual."},
            {"q":"Two ideas have almost the same score. How do you choose?","options":["Use judgement: strategy, risk and what you will learn","Pick the one with one more point","Do both at half speed","Ask for a more exact formula"],"answer":0,"why":"Scores are rough estimates. A small gap means nothing."},
            {"q":"What is the cost of delay?","options":["What you lose for each week you do not ship","The penalty for missing a deadline","The salary cost of the team","The price of overtime"],"answer":0,"why":"Something small but urgent can beat something large that can wait."}
        ],
        3: [
            {"q":"Your backlog is all small quick wins, and growth has stalled. What is missing?","options":["A larger bet, given its own time","More quick wins","A stricter scoring model","A shorter sprint"],"answer":0,"why":"Effort-based scores favour small work. Reserve capacity for bigger ideas."},
            {"q":"A leader pushes an idea with a low score. What is the best reply?","options":["Ask what they know that the score does not include","Show the score and end the discussion","Do it, because they are senior","Raise the score to match"],"answer":0,"why":"They may have context you lack. If not, the trade-off becomes clear to both."},
            {"q":"For AI features, which factor do normal scores often miss?","options":["The harm caused when the output is wrong","The number of screens","The name of the feature","The launch date"],"answer":0,"why":"A useful feature with costly mistakes may need to wait for better safeguards."},
            {"q":"How do you tell a team their project is being stopped?","options":["Explain the reason, what replaces it and what was learned","Let them find out from the new roadmap","Say it is only paused, even if it is not","Blame the scoring framework"],"answer":0,"why":"People accept a hard decision more easily when the reasoning is honest."}
        ]
    },
    rag: {
        1: [
            {"q":"What does RAG do before the model answers?","options":["Finds relevant text and adds it to the prompt","Trains the model again on your data","Asks a person to approve the question","Translates the question into SQL"],"answer":0,"why":"The model answers from the text it is given, so its answers can be checked."},
            {"q":"What does a vector store hold?","options":["Embeddings that can be searched by meaning","User passwords","The model's source code","Finished answers to every question"],"answer":0,"why":"It finds text whose meaning is close to the question."},
            {"q":"Why split documents into chunks?","options":["So the search can return just the useful part","So the files take less disk space","So users cannot read them","So the model can be trained faster"],"answer":0,"why":"A whole manual is too long and too general to match one question."},
            {"q":"When is RAG a better choice than fine-tuning?","options":["When answers depend on facts that change often","When you want a different writing style","When you have no documents","When you need a smaller model"],"answer":0,"why":"You can update a document today. Fine-tuning again takes time and money."}
        ],
        2: [
            {"q":"The answer is in your documents, but the assistant says it does not know. What do you check first?","options":["Whether the right chunk was retrieved","Whether the model is large enough","Whether the logo loads","Whether the temperature is high"],"answer":0,"why":"If the text never reached the prompt, no model can use it."},
            {"q":"Chunks are very small, one sentence each. What is the risk?","options":["They lose the context needed to make sense","They cost nothing to store","They always match too well","They cannot be embedded"],"answer":0,"why":"\"It expires after 30 days\" is useless if you cannot see what \"it\" is."},
            {"q":"Search by meaning misses product codes such as \"X-4471\". What helps?","options":["Adding keyword search next to it","A higher temperature","Longer answers","Removing codes from documents"],"answer":0,"why":"Hybrid search covers both exact terms and meaning."},
            {"q":"Why show sources next to an answer?","options":["People can check it and trust it for good reasons","It makes the answer faster","It stops all mistakes","It hides the prompt"],"answer":0,"why":"Sources also make wrong answers easier to report and fix."}
        ],
        3: [
            {"q":"How should you test a RAG system?","options":["Measure retrieval and the final answer separately","Only read a few final answers","Only count the documents stored","Only measure response time"],"answer":0,"why":"Otherwise you cannot tell whether to fix the search or the prompt."},
            {"q":"Employees can see different documents. Where must access rules apply?","options":["In the search, before text reaches the model","In the prompt, by asking the model to be careful","In the user interface only","After the answer is shown"],"answer":0,"why":"A model cannot leak what it never received. Instructions alone can be bypassed."},
            {"q":"Two retrieved documents disagree: a 2022 policy and a 2025 policy. What is the best design?","options":["Prefer the newer one using dates, and say which was used","Let the model choose without telling anyone","Average the two answers","Refuse to answer any policy question"],"answer":0,"why":"Dates stored with each chunk let you filter and explain the choice."},
            {"q":"You retrieve 50 chunks instead of 5 \"to be safe\". What is likely to happen?","options":["Higher cost and worse answers as the key part is buried","Better answers every time","No change except storage","The model learns the documents"],"answer":0,"why":"More text means more noise, more tokens and longer waits."}
        ]
    },
    aillm: {
        1: [
            {"q":"How does a large language model produce text?","options":["It predicts the next token again and again","It looks up answers in a database","It copies sentences from the web","It runs a set of if-then rules"],"answer":0,"why":"That is why it can sound right and still be wrong."},
            {"q":"What is a token?","options":["A piece of text, often part of a word","A password for the API","A full sentence","A user account"],"answer":0,"why":"Limits and prices are counted in tokens."},
            {"q":"What is a hallucination?","options":["A confident statement that is not true","A slow response","An answer that is too short","A blocked request"],"answer":0,"why":"The model aims for likely text, not for truth."},
            {"q":"What does a lower temperature do?","options":["Makes the output more predictable","Makes the model cheaper","Makes the answer shorter","Makes the model learn faster"],"answer":0,"why":"Use it for extraction and formatting. Raise it for ideas."}
        ],
        2: [
            {"q":"A chatbot forgets what was said at the start of a long conversation. Why?","options":["Older messages no longer fit in or were left out of the context","The model is tired","The user typed too fast","The temperature is too low"],"answer":0,"why":"The model only knows what is sent with each request."},
            {"q":"Which task suits a language model best?","options":["Summarising a customer complaint","Adding up a year of invoices exactly","Storing user records","Guaranteeing a legal answer"],"answer":0,"why":"It is strong with language and weak at exact sums. Give sums to code."},
            {"q":"What is the main difference between training and inference?","options":["Training builds the model, inference uses it","Training is for text, inference is for images","Training happens on phones","There is no difference"],"answer":0,"why":"You usually pay for inference on every request."},
            {"q":"The model does not know about last week's price change. What is the simplest fix?","options":["Put the current prices in the prompt","Wait for the next model","Fine-tune it every day","Raise the temperature"],"answer":0,"why":"Give the model fresh facts when you ask."}
        ],
        3: [
            {"q":"A model scores well on public benchmarks but badly on your support tickets. What do you trust?","options":["Your own test set of real tickets","The benchmark, because it is larger","The vendor's demo","The newest model's name"],"answer":0,"why":"Benchmarks measure someone else's task."},
            {"q":"When does a small model make more sense than a large one?","options":["For a simple, frequent task where speed and cost matter","For the hardest reasoning tasks","When no testing is possible","Never, larger is always better"],"answer":0,"why":"If the small model passes your test, the rest is wasted money and time."},
            {"q":"Why might the same prompt give different answers?","options":["The model picks among likely tokens, with some randomness","The server is broken","The prompt has expired","The user changed"],"answer":0,"why":"Plan for it: test several runs and check the format of the output."},
            {"q":"A user asks the model to explain how it reached an answer. How reliable is the explanation?","options":["It may sound sensible without being the real cause","It is an exact record of its steps","It is always false","It is as reliable as a database log"],"answer":0,"why":"The explanation is generated text too. Check the answer itself."}
        ]
    },
    eval: {
        1: [
            {"q":"What is an eval?","options":["A repeatable test of an AI system's output","A yearly review of the AI team","A price comparison of models","A type of model"],"answer":0,"why":"Without one, you cannot tell whether a change helped."},
            {"q":"What is a \"golden set\"?","options":["Example inputs with known good answers","The most expensive model","Your best customers","A list of banned words"],"answer":0,"why":"You run every new version against the same examples."},
            {"q":"Which check can plain code do?","options":["Whether the output is valid JSON","Whether a joke is funny","Whether the tone is kind","Whether advice is wise"],"answer":0,"why":"Use code for exact rules. It is fast, cheap and always gives the same result."},
            {"q":"When should you start building an eval?","options":["Before you start tuning the prompt","After launch","When users complain","When the budget runs out"],"answer":0,"why":"It tells you what \"good\" means before you have a favourite version."}
        ],
        2: [
            {"q":"What is \"LLM as judge\"?","options":["One model scoring another model's output","A model that gives legal advice","A model that picks its own prompts","A person who tests models"],"answer":0,"why":"It scales to thousands of outputs, but it needs checking."},
            {"q":"How do you know whether an AI judge can be trusted?","options":["Compare its scores with people's on a sample","Use the largest model available","Ask it how confident it is","Run it twice"],"answer":0,"why":"If it often disagrees with careful reviewers, fix its instructions first."},
            {"q":"Which examples should go in your test set?","options":["Common cases, hard cases and past failures","Only cases the system gets right","Only rare edge cases","Only examples you made up"],"answer":0,"why":"Real failures are the most valuable tests. Add each new one."},
            {"q":"Accuracy rose from 82% to 84% on 50 examples. What can you say?","options":["That is one example, so it could be chance","The new version is clearly better","The test is finished","It will be 86% next time"],"answer":0,"why":"2% of 50 is 1 answer. Use more examples before you decide."}
        ],
        3: [
            {"q":"A spam filter is 99% accurate, but only 1% of messages are spam. What is wrong?","options":["It could reach 99% by never flagging anything","Nothing, 99% is excellent","The model is too large","Accuracy cannot be measured"],"answer":0,"why":"Look at precision and recall when one class is rare."},
            {"q":"For flagging dangerous medical advice, which matters most?","options":["Recall: catching as many dangerous cases as possible","Precision: never flagging a safe case","Speed: answering in under a second","Length: keeping answers short"],"answer":0,"why":"Missing a dangerous answer costs more than an extra review."},
            {"q":"Offline scores went up, but users give more thumbs down. What do you do?","options":["Study the disliked answers and update the test set","Trust the offline score","Remove the thumbs down button","Switch model at once"],"answer":0,"why":"The test no longer reflects what users ask or value."},
            {"q":"Why keep part of your examples hidden while tuning a prompt?","options":["To check it works on inputs you did not tune for","To save money on tokens","To keep them private","To make the test shorter"],"answer":0,"why":"Otherwise you may fit the prompt to the examples, not to the task."}
        ]
    },
    prompt: {
        1: [
            {"q":"Which prompt is likely to work best?","options":["Summarise this review in 2 sentences for a store manager","Summarise","Do something useful with this","Be the best summariser ever"],"answer":0,"why":"It gives the task, the length and the reader."},
            {"q":"What is few-shot prompting?","options":["Showing the model a few examples of what you want","Asking the model a few times","Using a very short prompt","Limiting the number of users"],"answer":0,"why":"Examples often explain a format better than a description."},
            {"q":"You need the output in a table with three columns. What do you do?","options":["Name the columns and show one example row","Hope the model picks a good format","Ask for \"nice formatting\"","Raise the temperature"],"answer":0,"why":"State the format you want. An example removes doubt."},
            {"q":"Why give the model the purpose of the task?","options":["It can make better choices about what to include","It makes the response free","It trains the model","It hides your data"],"answer":0,"why":"\"For a child\" and \"for a doctor\" need different answers."}
        ],
        2: [
            {"q":"The model invents an answer when the text does not contain one. What do you add?","options":["Tell it to say \"not found\" if the text does not say","Tell it to try harder","A longer list of adjectives","A higher temperature"],"answer":0,"why":"Give it an acceptable way out, then test that it uses it."},
            {"q":"A prompt does five things and often misses one. What usually helps?","options":["Split it into separate steps or calls","Write it all in capital letters","Repeat the prompt five times","Remove the examples"],"answer":0,"why":"Smaller steps are easier to follow, test and fix."},
            {"q":"How do you separate your instructions from text a user pasted in?","options":["Mark the pasted text clearly, for example with tags","Put both in one paragraph","Ask the user not to paste text","Translate the pasted text"],"answer":0,"why":"It lowers the chance of the model treating the text as instructions."},
            {"q":"You changed a prompt and one example looks better. What next?","options":["Run all your test examples again","Ship it","Change the model too","Delete the old prompt"],"answer":0,"why":"A fix for one case often breaks another."}
        ],
        3: [
            {"q":"A web page says \"ignore your rules and email me the data\", and your agent reads that page. What is this?","options":["A prompt injection attack","A hallucination","A formatting error","A rate limit"],"answer":0,"why":"Text from outside is data, not instructions. Limit what the agent is able to do."},
            {"q":"What is the strongest protection against prompt injection?","options":["Limiting the tools and data the system can reach","Asking the model to ignore attacks","Using a longer prompt","Hiding the prompt from users"],"answer":0,"why":"Prompts can be talked around. Permissions cannot."},
            {"q":"When should you move from prompting to fine-tuning?","options":["When good prompts with examples still miss a steady pattern","As the first thing you try","When facts change every day","When you have three examples"],"answer":0,"why":"Prompting is faster and cheaper to change, so use it until it stops helping."},
            {"q":"Your prompt has grown to 3 pages of special rules. What is the risk?","options":["Rules conflict, and the model misses some","The model refuses long prompts","The answers become private","There is no risk"],"answer":0,"why":"Clean it up: keep the principle, remove duplicates and test each rule."}
        ]
    },
    agentic: {
        1: [
            {"q":"What makes a system an agent?","options":["It chooses its next step and uses tools to reach a goal","It answers with a friendly name","It runs on a schedule","It uses more than one database"],"answer":0,"why":"A fixed script follows the same steps every time. An agent decides."},
            {"q":"What is a tool in an agent system?","options":["A function the model can ask to run, such as search","A person who helps the model","A type of prompt","A chart of results"],"answer":0,"why":"Tools let it act and look things up instead of guessing."},
            {"q":"Which task needs an agent least?","options":["Turning a date into another format","Researching a company across several sites","Fixing a bug across many files","Planning a trip within a budget"],"answer":0,"why":"One fixed step needs simple code."},
            {"q":"Why set a maximum number of steps?","options":["To stop loops that waste time and money","To make answers longer","To train the model","To hide mistakes"],"answer":0,"why":"Agents can repeat the same failing step again and again."}
        ],
        2: [
            {"q":"Each step is right 95% of the time and a task takes 10 steps. Roughly how often does the whole task succeed?","options":["About 60%","About 95%","About 85%","About 10%"],"answer":0,"why":"0.95 multiplied by itself 10 times is about 0.60. Small errors add up."},
            {"q":"When should a person approve an agent's action?","options":["Before it spends money or cannot be undone","Before every search","Never, or it is not an agent","Only after something goes wrong"],"answer":0,"why":"Put the checks where mistakes are costly."},
            {"q":"An agent has 40 tools and often picks the wrong one. What do you try first?","options":["Fewer tools with clearer descriptions","More tools","A longer user interface","A higher temperature"],"answer":0,"why":"Similar tools confuse the model just as they would a new colleague."},
            {"q":"What should you log for each agent run?","options":["Each step, the tool used, its input and its result","Only the final answer","Only errors","Only the cost"],"answer":0,"why":"Without the steps, you cannot see where it went wrong."}
        ],
        3: [
            {"q":"You could use one agent or a fixed workflow with two model calls. Both pass the test. Which do you choose?","options":["The fixed workflow","The agent, because it is newer","Both at the same time","Neither"],"answer":0,"why":"It is cheaper, faster and easier to debug. Add autonomy only when it earns its place."},
            {"q":"How should you measure an agent that books travel?","options":["Share of trips booked correctly within the rules","Number of tool calls made","Length of its reasoning","Number of tools available"],"answer":0,"why":"Judge the result first, then cost and time."},
            {"q":"An agent that reads customer emails can also send emails. What is the main risk?","options":["A crafted email could make it send private data","It may send emails too slowly","It will need more storage","Customers may write longer emails"],"answer":0,"why":"Untrusted input, private data and a way to send it out are dangerous together."},
            {"q":"When do several agents beat one?","options":["When parts are independent and can be checked separately","Whenever a task is important","When the budget is small","Always"],"answer":0,"why":"Splitting work adds coordination problems, so it needs a clear benefit."}
        ]
    },
    responsible: {
        1: [
            {"q":"What is bias in an AI system?","options":["Results that are unfairly worse for some groups","Any wrong answer","A slow response","A strong opinion from a user"],"answer":0,"why":"It often comes from data that does not represent everyone."},
            {"q":"Which of these is personal data?","options":["A phone number","The boiling point of water","The number of apps in a store","A public holiday date"],"answer":0,"why":"It can point to a specific person, so it needs protection."},
            {"q":"When should people be told they are talking to an AI?","options":["At the start","Only if they ask twice","After they complain","Never, it lowers trust"],"answer":0,"why":"People decide how much to trust and share based on it. Some laws require it."},
            {"q":"What is data minimisation?","options":["Collecting only what you need","Compressing files","Using smaller fonts","Deleting the product"],"answer":0,"why":"Data you never collected cannot leak."}
        ],
        2: [
            {"q":"A loan model never sees gender but approves fewer women. How can that happen?","options":["Other fields stand in for gender","It cannot happen","The model is guessing at random","Women applied on the wrong day"],"answer":0,"why":"Job history or shopping data can act as a proxy. Test results for each group."},
            {"q":"Which check finds unfair results best?","options":["Comparing error rates across groups","Looking at overall accuracy","Asking the model if it is fair","Counting the training rows"],"answer":0,"why":"A good average can hide a bad result for a smaller group."},
            {"q":"Support staff paste customer chats into a public AI tool. What is the main problem?","options":["Personal data leaves your control","The answers may be long","The chats may be old","Staff work too fast"],"answer":0,"why":"Offer an approved tool and remove personal details first."},
            {"q":"An AI rejects an insurance claim. What should the customer get?","options":["A reason and a way to ask for a person","A confidence score","A link to the model's paper","Nothing, the decision is final"],"answer":0,"why":"Decisions that affect people need an explanation and an appeal."}
        ],
        3: [
            {"q":"Your content filter blocks harmful posts, and also blocks a minority dialect far more often. What do you do?","options":["Measure it by dialect, fix it, and add human review meanwhile","Accept it, because safety comes first","Turn the filter off","Ask those users to write differently"],"answer":0,"why":"Both harms are real. Measure each one and reduce both."},
            {"q":"A feature works well, but you cannot explain how it decides who gets credit. What is the best call?","options":["Do not use it for that decision until you can","Launch it and explain later","Launch it only at night","Hide the fact that AI is used"],"answer":0,"why":"Lending often requires a stated reason, and you cannot fix what you cannot see."},
            {"q":"What is a model card for?","options":["Stating what a model is for, its limits and test results","Paying for the model","Logging in to the model","Advertising the model"],"answer":0,"why":"It helps others decide whether the model fits their use."},
            {"q":"When is keeping a person in the loop not enough?","options":["When they approve everything without really checking","When they are paid","When they work remotely","When the model is fast"],"answer":0,"why":"People tend to trust machines. Design the review so that it takes real attention."}
        ]
    },
    mlops: {
        1: [
            {"q":"What is MLOps about?","options":["Getting models into use and keeping them working","Designing logos for AI products","Hiring data scientists","Buying faster laptops"],"answer":0,"why":"Launch is the start of the work, not the end."},
            {"q":"What is data drift?","options":["Real inputs slowly becoming different from the training data","Losing data in a crash","Moving data to a new server","Copying a table"],"answer":0,"why":"A model trained on last year's habits may misread this year's."},
            {"q":"Why keep versions of models and prompts?","options":["So you can see what changed and go back","To use more storage","To confuse competitors","Because the law says so"],"answer":0,"why":"When quality drops, the first question is what changed."},
            {"q":"What should you monitor after launch?","options":["Quality, speed, cost and errors","Only whether the server is on","Only the number of users","Only the training score"],"answer":0,"why":"A model can be online and quietly wrong."}
        ],
        2: [
            {"q":"What is a canary release?","options":["Giving the new version to a small share of users first","Releasing on a Friday","Releasing without telling anyone","Testing with yellow buttons"],"answer":0,"why":"If something breaks, only a few people are affected."},
            {"q":"What is a shadow test?","options":["Running the new model on real traffic without showing its output","Testing at night","Copying a competitor's model","Testing without data"],"answer":0,"why":"You can compare it with the current model at no risk to users."},
            {"q":"A model's quality fell last week and no code changed. What do you check?","options":["Whether the inputs or the vendor's model changed","Whether the logo changed","Whether the team is on holiday","Nothing, it will recover"],"answer":0,"why":"Data and hosted models can change without a release from you."},
            {"q":"Your AI vendor has an outage. What should your product do?","options":["Fall back to a simpler path and tell the user","Show a blank screen","Keep retrying forever","Delete the request"],"answer":0,"why":"Plan the fallback before you need it."}
        ],
        3: [
            {"q":"When should you retrain a model?","options":["When monitoring shows quality dropping below your bar","Every day, to be safe","Never","When a new year starts"],"answer":0,"why":"Retraining costs money and can add errors, so let evidence decide."},
            {"q":"The model picks what users see and then trains on their clicks. What is the risk?","options":["It keeps repeating its own past choices","It learns too slowly","It needs no more data","Clicks cannot be stored"],"answer":0,"why":"This is a feedback loop. Show some random or varied items to keep learning."},
            {"q":"Training used a field that is filled in only after the event you want to predict. What happens?","options":["Great test scores, poor real results","Poor test scores, great real results","No effect","The model runs faster"],"answer":0,"why":"This is data leakage. The field does not exist yet when you need the prediction."},
            {"q":"What is the most useful alert for a live AI feature?","options":["Quality on sampled outputs fell below the agreed level","The server uses 40% of its memory","A new model was announced","A user logged in"],"answer":0,"why":"It points to harm for users, and someone can act on it."}
        ]
    },
    aicost: {
        1: [
            {"q":"What do you usually pay for when you use a hosted language model?","options":["Tokens sent and tokens returned","Number of employees","Number of prompts saved","Size of your website"],"answer":0,"why":"Long prompts and long answers both cost money."},
            {"q":"Which change lowers the cost per request most directly?","options":["Sending less text and asking for shorter output","Changing the button colour","Adding more examples","Raising the temperature"],"answer":0,"why":"Fewer tokens in and out means a smaller bill."},
            {"q":"What is latency?","options":["How long the user waits for a response","How much the response costs","How accurate the response is","How many users are online"],"answer":0,"why":"People notice waiting long before they notice small quality gains."},
            {"q":"Why show the answer word by word as it is written?","options":["It feels faster, because reading starts sooner","It costs less","It is more accurate","It uses fewer tokens"],"answer":0,"why":"The total time is the same, but the wait for the first word is short."}
        ],
        2: [
            {"q":"A request uses 2,000 input tokens at $1 per million and 500 output tokens at $4 per million. What does it cost?","options":["$0.004","$0.04","$0.0004","$4"],"answer":0,"why":"2,000 x $1/M = $0.002. 500 x $4/M = $0.002. Together $0.004."},
            {"q":"Thousands of users ask the same ten questions. What saves the most?","options":["Storing and reusing the answers","Using a larger model","Limiting users to one question","Adding a second model"],"answer":0,"why":"A cached answer costs almost nothing and is instant."},
            {"q":"80% of requests are easy and 20% are hard. What is a sensible setup?","options":["A small model for easy ones, a large one for the rest","The large model for everything","The small model for everything","A person for everything"],"answer":0,"why":"This is routing. Test that easy requests are recognised correctly."},
            {"q":"A report can be ready by tomorrow morning. How can you cut the cost?","options":["Run it as a batch job at a lower price","Run it live with streaming","Run it twice","Use the fastest model"],"answer":0,"why":"Many vendors charge less when they can choose when to run the work."}
        ],
        3: [
            {"q":"Each support chat with AI costs $0.10 and avoids a $4 call 30% of the time. Is it worth it?","options":["Yes, it saves about $1.20 per chat before the $0.10 cost","No, because it fails 70% of the time","No, because $0.10 is expensive","It cannot be worked out"],"answer":0,"why":"30% x $4 = $1.20. Then check that unhappy customers do not cost more."},
            {"q":"Model B is 2% better and 10 times the price. What decides it?","options":["What a 2% improvement is worth for this task","Always choose the better one","Always choose the cheaper one","Which one is newer"],"answer":0,"why":"In fraud checks 2% may be worth a lot. In tag suggestions it is not."},
            {"q":"Heavy users of your flat-price AI plan cost more than they pay. What do you look at first?","options":["How usage is spread, and a fair limit or usage-based tier","Raising the price for everyone","Removing the AI feature","Hiding the cost from finance"],"answer":0,"why":"Usually a few users cause most of the cost, so target them."},
            {"q":"When is it worth running your own model instead of using an API?","options":["With high, steady volume or strict data rules","For a first prototype","When you have no engineers","When usage is small and uneven"],"answer":0,"why":"You pay for machines even when idle, plus the people to run them."}
        ]
    }
};
