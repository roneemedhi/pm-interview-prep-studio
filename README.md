# PM Interview Prep Studio

Product management interviews go better with structure. Panic rarely helps anyone think clearly.

This studio gives you realistic questions, a framework hint for each one, a timer, and a simple way to score yourself, so practice feels like rehearsal rather than cramming.

🚀 **Live Interactive Demo:** [Launch App](https://interview.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![PM Interview Prep Studio home page, practise PM interviews with structure, not panic, with round-type practice options](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Who it is for

Product managers preparing for interviews, from associate level to Head of Product, who want structured practice across the common round types.

## What it does

- **Free sample set:** 12 sample questions across 6 categories, product sense, execution, strategy, estimation, AI product and behavioural.
- **Framework hint for every question:** reveal the structure after you have tried answering out loud or in notes.
- **Practice timer:** a suggested 25 minute round timer, with 10 and 45 minute options, plus pause and reset.
- **Self-scoring:** score each answer from 1 to 5 and track progress on the free set. Scores stay in your browser.
- **Frameworks cheat-sheet:** six reusable structures for the round types above.
- **Filters and random practice:** filter by difficulty or category, or pull a random question.

## What to try first

1. Pick the category you find hardest.
2. Start the timer and answer one question out loud.
3. Reveal the framework hint, then score yourself honestly.

## Status and pricing

The sample set is free, with no sign-up. The full pack with a mock session is listed at ₹999 one-time, enquiry only while payments are paused, so do not pay yet. Delivery is arranged only after written enquiry confirmation, via the enquiry form in the app or [productbyronee.me](https://productbyronee.me).

This is practice material and feedback. It does not guarantee a job, an interview call, or any hiring outcome.

## Run locally

There is no build step and no package to install. Clone the repository and serve the root with any static file server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Tech stack

A static page with vanilla JavaScript and CSS in `src/`, plus an external pre-paint `theme.js` for light and dark themes. Scores are saved only in the browser with localStorage.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first, keep changes focused, and run `node tests/smoke.test.mjs` before submitting. Never commit secrets or personal information.

## Licence

MIT, see [LICENSE](LICENSE).
