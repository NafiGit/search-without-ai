# Search without AI – demo

A tiny static demo of the idea in the BlogLLM article about Google's FTC settlement: a search page where AI features can be switched on or off, plus mock admin controls.

**This is not Google and uses no Google data.** All results are invented **demo data** (example.com URLs), and the AI summary is a local text template, not a model.

## Screenshots

AI Mode ON, with the demo summary panel above the results:

![Search without AI demo with AI Mode on, showing a labelled demo summary panel above plain demo results](docs/images/ai-mode-on.png)

AI Mode OFF, plain ranked results only:

![Search without AI demo with AI Mode off, showing plain ranked demo results and the note that AI features are off for this account](docs/images/ai-mode-off.png)

## What it shows

- **AI Mode toggle** (accessible switch, `aria-checked`, keyboard usable).
  - ON: a clearly labelled "DEMO SUMMARY" panel appears above the results.
  - OFF: plain ranked results only, with the note "AI features are off for this account."
- **Search box** filters 12 built-in demo entries (LLM retrieval, COPPA, search engines, homework help, family controls, visual search).
- **Admin controls (demo)**: checkboxes for AI Overviews, AI Mode, Lens and Gemini for children. Turning off both AI Overviews and AI Mode locks the toggle off; the state line and Lens note update.

## Run

No build step, no network, no dependencies.

```
# either open index.html in a browser, or:
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Background (from the article)

- $1 billion FTC settlement announced 16 December 2026.
- Schools can choose Search without AI Overviews, AI Mode and Lens.
- Parents get Family Link controls, including disabling Gemini for children.
- The case involves COPPA; the previous largest was TikTok at $400 million.

Nothing else about Google or the FTC is claimed here.

## Links

- Article: https://blogllm.com/p/google-search-without-ai-mode-ftc-settlement
- Sources cited in the article:
  - Reuters: https://www.reuters.com/business/google-pay-1-billion-let-schools-opt-out-ai-mode-ftc-settlement-2026-12-16/
  - TechCrunch: https://techcrunch.com/2026/12/16/google-will-let-schools-switch-off-ai-in-search-after-1b-ftc-settlement/

## Files

`index.html`, `styles.css`, `app.js`, `README.md`
