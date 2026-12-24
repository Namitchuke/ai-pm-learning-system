# Refresh the learning content

Facts about companies and AI tools go out of date. Every three to six months, open a new Claude Code session on this repository and paste the prompt below. Last refresh: December 2026.

```text
Refresh the learning content of this website. Do the work yourself, do not only list problems.

WHERE THINGS ARE
- client/data.js: weeks (tasks, links, quiz), interview questions, cases, skill quizzes, books.
- server/content/answers.json: hints, model answers and weekly study guides. The keys are the exact question or case title.
- client/js/tips.js: explanations and the word list.
- server/content/sync.js: copies changes into the live database when the server starts.

STEP 1. FIND WHAT IS OUT OF DATE
- Read every week, question, case and answer.
- Check each claim about a company, product, law or number with a web search. Look for: products that closed or were renamed, features that now exist, new laws, changed market shares, and AI model names or prices.
- Open every link. A 404, or a redirect to an unrelated page, is dead. A 403 or 429 usually means the site blocks robots, so keep that link.

STEP 2. FIX IT
- Use only facts you found in a source. If sources disagree or you cannot confirm something, write the text so it does not depend on it.
- Prefer wording that lasts: "a large model and a small one", with a link to the live price page, not a version number or a price.
- When you change a question, also check its approach, hint and model answer.
- Use plain English and short sentences. No long dashes. No buzzwords.

RULES THAT PROTECT LEARNERS' PROGRESS
- If you reword an interview question or a case title, keep the FIRST wording in a field called `was`. If the item already has `was`, leave that value alone. Rename the key in answers.json to match the new wording.
- Do not change the number or order of tasks in a week, or of quiz questions. Keep the right answer in the same position. You may add quiz questions at the end.
- Do not remove questions or cases, and do not add new ones in data.js: the sync only updates existing items. Add new ones in the admin page of the website.
- Items edited in the admin page are never overwritten. List any that look out of date so I can fix them there.

STEP 3. CHECK
- Run: TEST_MONGODB_URI=<a throwaway MongoDB> npm test
- Start the site locally and look at a week, a question and a case, on a computer and on a phone-sized screen.
- Update the "Last refresh" date in docs/CONTENT_REFRESH_PROMPT.md.
- Open a pull request with a table: what was wrong, what is true now, and the source. Do not merge it until I say so.
```

Merging to `main` puts the changes live. Render restarts the website, and the server updates the database by itself.
