/** All the explanations in the app: section tips, question-type guides, skill notes, glossary. */
window.TIPS = {
    plan: {
        title: 'Your weekly plan',
        body: 'The plan runs for 24 weeks. Every week has the same four steps: learn the ideas, do the tasks, check yourself with a short quiz, then practise.',
        list: ['The box at the top always shows your next step. Select any of the four steps in it to jump there.',
            'Use Previous and Next to look at any other week. Looking ahead does not change your plan.',
            'If you fall behind or finish early, open the week you are really on and choose "Make this my current week".',
            'Short on time? Do the tasks first. They count towards your progress and your portfolio.']
    },
    learn: {
        title: 'Learn',
        body: 'Start here each week. The study guide gives you the main ideas in a few minutes, and the links go deeper.',
        list: ['Read the guide before the links, so you know what to look for.', 'The first three links matter most. The others are for when you have time.',
            'Links open other websites. If one is down or asks you to pay, skip it. The guide and the notes under each task cover the essentials.']
    },
    tasks: {
        title: 'Do',
        body: 'These tasks turn reading into something you can show. Each one says what it means and how to tell when it is finished.',
        list: ['Tick a task only when its "Done when" line is true.', 'Your overall progress is the share of tasks you have ticked across all 24 weeks.']
    },
    quiz: {
        title: 'Check',
        body: 'A few questions to see whether the ideas stuck. You see the right answer as soon as you choose.',
        list: ['Wrong answers are useful. Go back to the study guide for that point.', 'You can clear your answers and take it again at any time.']
    },
    log: {
        title: 'Practise',
        body: 'Two interview questions and one case that fit what you learned this week. Below them, you can see how much you have practised.',
        list: ['Ticking a question in Interviews or Cases adds to the counts for you.', 'Use + for practice you did somewhere else, such as a mock with a friend or a chapter in a book.']
    },
    interviews: {
        title: 'Interview questions',
        body: 'Real interview-style questions. Answer out loud or on paper before you open the help.',
        list: ['Give yourself 2 minutes to plan and 10 minutes to answer.', 'Then open the hint, the approach and the model answer, in that order.',
            'The model answer is one good answer, not the only one. Compare its structure with yours.', 'Tick the question when you have practised it.']
    },
    cases: {
        title: 'Case studies',
        body: 'Longer problems about real companies. Treat each one like a take-home assignment.',
        list: ['Spend 30 to 45 minutes and write one page: users, problem, options, your choice, how you would measure it.',
            'Compare with the model answer only after you have written yours.', 'Save the decisions you are proud of in your decision log, under Skills.']
    },
    skills: {
        title: 'Skill checks',
        body: '16 skills that come up in AI product manager interviews. Each has three short quizzes: Basics, Applied and Advanced.',
        list: ['Score 70% or more to pass a level.', 'You can start at any level. If Basics feels easy, try Applied.', 'If you do not pass, you get links to study before you retake it.']
    },
    portfolio: {
        title: 'Portfolio',
        body: 'Six pieces of work to show in interviews. You make them as part of the weekly tasks.',
        list: ['Tick one when you could send the link to a recruiter today.']
    },
    warmup: {
        title: 'Warm-up questions',
        body: 'Short questions to get into interview mode. Open one to see how to structure an answer.', list: []
    },
    decisions: {
        title: 'Decision log',
        body: 'Private notes on product decisions: what you chose, what you gave up, and why.',
        list: ['Interviewers often ask "tell me about a trade-off you made". This is where you collect your answers.', 'Example: "Chose a smaller model for summaries. Slightly lower quality, but 5 times cheaper and fast enough."', 'These notes are private. The admin page does not show them.']
    },
    overall: {
        title: 'Overall progress',
        body: 'The share of all weekly tasks you have ticked. Quizzes and practice questions do not change this number.', list: []
    },
    readiness: {
        title: 'Interview readiness',
        body: 'A rough guide to how prepared you are, not a prediction. It combines five things.',
        list: ['Weekly tasks count for 30%.', 'Skill checks count for 25%.', 'Portfolio, case studies (goal 30) and interview questions (goal 30) count for 15% each.', '60% or more is a good time to start applying.']
    },
    roadmap: {
        title: 'Roadmap',
        body: 'All 24 weeks in six phases. Select a week to open it.', list: ['The number is the share of that week\'s tasks you have ticked.']
    },
    milestones: {
        title: 'Milestones',
        body: 'Points worth celebrating. They unlock on their own as you tick things off.', list: []
    },
    totals: {
        title: 'Totals',
        body: 'Everything you have done since you started.',
        list: ['Case studies and interview questions go up when you tick one or log practice.', 'Add your job applications here yourself.', 'Quiz average counts only the questions you have answered.']
    },
    library: {
        title: 'Library',
        body: 'Everything to read and watch, in one place: books, case archives, and the study guide and links for every week.',
        list: ['We check links from time to time, but sites do move pages. The study guides are stored here, so they always work.']
    }
};

window.CATEGORY_NOTES = {
    'Product Sense': 'They want to see how you think about users. Pick one user group, name their biggest problem, offer two or three ideas, choose one, and say how you would measure it.',
    'Execution': 'A number moved and you must find out why. Confirm the data is right, narrow it down by segment (platform, region, new or old users), then check causes inside the company before causes outside it.',
    'Guesstimate': 'The method matters more than the number. Break it into parts you can estimate, say each assumption out loud, use round numbers, and compare the result with something you know.',
    'Strategy': 'Give a clear recommendation. Cover the market, what the company is good at, the risks, and what would change your mind.',
    'Technical': 'You do not need to code. Explain how the pieces fit together in plain words, and name one trade-off, such as speed against cost.',
    'Behavioral': 'Use STAR: situation, task, action, result. Spend most of your time on what you did yourself, and finish with what you learned. The model answers are templates, so use your own story.',
    'AI/ML': 'Cover four things: is AI the right tool, how you would judge quality, what happens when it is wrong, and what it costs to run.',
    'Critical Thinking': 'There is no obvious answer. Lay out both sides, say what evidence would settle it, then commit to a position.'
};

window.SKILL_NOTES = {
    jtbd: 'Work out what progress people are trying to make when they "hire" a product.',
    prd: 'Write a document that tells a team what to build, for whom, and how to know it worked.',
    northstar: 'Pick the one number that shows users get value, and the numbers that must not get worse.',
    abtesting: 'Compare two versions fairly to learn which one works better.',
    design: 'Go from a user problem to a simple, usable solution.',
    sql: 'Get answers from data yourself, without waiting for an analyst.',
    cohort: 'Follow groups of users over time to see who stays and who leaves.',
    prioritize: 'Decide what to build first, and explain why the rest can wait.',
    rag: 'Give a language model your own documents to answer from, so it relies less on memory.',
    aillm: 'Know what language models can and cannot do, and why.',
    eval: 'Measure whether an AI feature is good enough to ship.',
    prompt: 'Write instructions that get reliable output from a model.',
    agentic: 'Understand AI that plans steps and uses tools, and when that is worth it.',
    responsible: 'Spot harm, bias and privacy problems before users do.',
    mlops: 'Know what it takes to keep a model working after launch.',
    aicost: 'Balance quality, speed and price when choosing a model.'
};

window.ARTIFACT_NOTES = {
    ship: 'A working product people can try. You build it from week 7 and put it online in week 10.',
    prd: 'A product document for an AI feature in an app you know. Week 5.',
    rag: 'An assistant that answers from a set of documents in one field. Week 9.',
    tear: 'A published breakdown of how one product works and what you would change.',
    resume: 'One page, with a number in every bullet. Week 17.',
    linkedin: 'A headline, summary and featured links that match your resume. Week 18.'
};

window.GLOSSARY = [
    ['A/B test', 'Showing two versions to random groups of users and comparing the results.'],
    ['Activation', 'The moment a new user first gets real value, such as sending their first message.'],
    ['Agent', 'An AI system that decides its own steps and uses tools to finish a task.'],
    ['AOV', 'Average order value: total sales divided by number of orders.'],
    ['CAC', 'Customer acquisition cost: what you spend, on average, to win one customer.'],
    ['Chunking', 'Splitting documents into smaller pieces so a search can find the right part.'],
    ['Churn', 'The share of users or customers who stop using a product in a period.'],
    ['Cohort', 'A group of users who started at the same time or share a trait, followed over time.'],
    ['Context window', 'How much text a model can take in at once, counted in tokens.'],
    ['CTE', 'A named step inside an SQL query, written with WITH, that keeps long queries readable.'],
    ['DAU and MAU', 'Daily and monthly active users. DAU divided by MAU shows how often people come back.'],
    ['Diffusion model', 'A model that makes images by starting from noise and cleaning it up step by step.'],
    ['Embedding', 'A list of numbers that stands for a piece of text, so similar meanings sit close together.'],
    ['Eval', 'A repeatable test of how good an AI system\'s output is.'],
    ['Fine-tuning', 'Training an existing model further on your own examples to change how it behaves.'],
    ['Function calling', 'Letting a model ask your code to do something, such as look up an order. Also called tool use.'],
    ['Funnel', 'The steps users go through to reach a goal, and how many drop out at each one.'],
    ['Guardrail metric', 'A number that must not get worse while you improve another one.'],
    ['Guardrails (AI)', 'Checks that stop an AI system from taking in or producing harmful or off-topic content.'],
    ['Guesstimate', 'An interview question where you estimate an unknown number from reasonable assumptions.'],
    ['Hallucination', 'When a model states something false as if it were true.'],
    ['Human in the loop', 'A person reviews or approves what the AI does at set points.'],
    ['Hybrid search', 'Combining keyword search with search by meaning.'],
    ['Inference', 'Running a trained model to get an output. This is what you pay for on each request.'],
    ['Input metric', 'Something your team can change directly, such as the number of restaurants listed.'],
    ['Jailbreak', 'A prompt written to make a model ignore its rules.'],
    ['JTBD', 'Jobs to be done: describing what people are trying to achieve, instead of who they are.'],
    ['Latency', 'How long a user waits for a response.'],
    ['LLM', 'Large language model: a model trained on a lot of text to predict what comes next.'],
    ['LLM as judge', 'Using one model to score another model\'s output. Check its scores against people\'s.'],
    ['LTV', 'Lifetime value: how much a customer is worth over the whole time they stay.'],
    ['MLOps', 'The work of deploying, monitoring and updating models in real use.'],
    ['MVP', 'Minimum viable product: the smallest version that teaches you whether the idea works.'],
    ['North Star metric', 'The one number that best shows users are getting value from the product.'],
    ['OMTM', 'One metric that matters: the number a team focuses on right now.'],
    ['Output metric', 'A result you want but cannot change directly, such as revenue.'],
    ['PII', 'Personally identifiable information: data that can point to a specific person.'],
    ['PRD', 'Product requirements document: what to build, for whom, why, and how success is measured.'],
    ['Prompt', 'The instructions and information you give a model.'],
    ['RAG', 'Retrieval-augmented generation: finding relevant documents first, then asking the model to answer from them.'],
    ['Retention', 'The share of users who come back after a day, a week or a month.'],
    ['RICE', 'A way to rank ideas: reach times impact times confidence, divided by effort.'],
    ['Sample size', 'How many users a test needs before you can trust the result.'],
    ['STAR', 'A structure for behavioral answers: situation, task, action, result.'],
    ['Statistical significance', 'A sign that a difference is unlikely to be chance alone.'],
    ['Synthetic data', 'Made-up data that imitates real data, used when real data is scarce or private.'],
    ['Token', 'A piece of a word. Models read, write and charge by the token.'],
    ['Vector store', 'A database that finds embeddings close to a given one.'],
    ['Window function', 'An SQL calculation across related rows that keeps every row, such as a running total.']
];
