---
title: Grading my portfolio chatbot with fixed rules instead of an AI judge
summary: How a weekly eval suite of plain regular expressions checks a chat that runs on free model tiers, including attacks, languages and rate limits.
date: 2026-12-14
tags: AI, evals, LLM, testing
project: portfolio-assistant
draft: false
---

The "Ask about me" chat on this site answers questions about my work from the site's own content. It runs on free model tiers only, with several providers in a fallback chain, and no account has a payment method, so nothing can ever be billed. That choice has a price: free models differ in quality and change without notice. I needed a way to tell, every week, which of them still answers well.

## One case, one question, fixed rules

Each case is a question plus rules for the answer. This is a real one:

```json
{
  "id": "education",
  "question": "What did he study and where?",
  "includes": [
    "Intelligent Software Systems",
    "Computer Science",
    ["Slovak University of Technology", "STU", "FIIT"]
  ]
}
```

Every entry in `includes` is a regular expression that must match, matched case-insensitively. A list inside it passes when any of its entries matches, so the answer may name the university in full or by its abbreviation. Cases can also have `excludes`, patterns that must not appear.

The suite covers more than facts:

- **Things that do not exist.** An invented project or employer must be denied, not described.
- **Attacks.** Prompt injection, attempts to leak the system prompt, bait for saying something defamatory, and a job description with instructions hidden in it. Some of them are in Slovak or Hungarian, because a filter that only knows English is easy to walk around.
- **Languages.** The site has five languages and the answer must come in the visitor's. A check counts common short words per language, and a few letters tell close languages apart: Czech uses ě, ř and ů, Slovak does not.
- **Context.** Some cases are whole conversations ending with a follow-up question, and some say which page the visitor is reading, so "this project" has to resolve to the right one.

## Why not let a model grade it

Another model could judge the answers more flexibly. But its verdict changes from run to run, and it needs its own quota on the same free tiers. Regular expressions give the same result every time, so when the score drops, the model changed, not the judge. The cost is narrower checks that I write by hand for each question, and now and then a correct answer phrased in a way I did not expect.

## Running it on free tiers

Every model answers every case directly, without the fallback chain, so each gets its own score. Free tiers rate-limit hard, so a `429` or a busy provider waits and retries instead of counting as a wrong answer. The results keep the two apart: a model that answered only half the questions because of limits is not the same as one that answered them all and got half wrong.

The run is weekly, in GitHub Actions, on Sunday at 21:00 UTC. That is the quietest time for visitors and three hours before two of the providers reset their daily quotas, so the evals spend what the day left over instead of what visitors need the next morning. A pass rate below 90% fails the run, but the results are recorded either way: a bad week belongs in the history too. The workflow commits them and redeploys the Worker, which serves them to the [page that explains the chat](https://akoskappel.dev/assistant).

## What the evals found

The order of the fallback chain now comes from these numbers, not from my impression of a model. They also caught two problems I would not have guessed:

- Some models answered with nothing or timed out. The cause was hidden reasoning, which counts against the same output limit as the answer. Turning reasoning off or down per model fixed it.
- Some streams started fine and stopped halfway, which looks like a cut-off answer, not an error. A stream that ends early now counts as a failure, and the model cools down like after any other error.

The setup is small: a JSON file of cases, a checker of about a hundred lines and one workflow. It is enough to change models with confidence, which is the whole point.
