# goSTOPS Kasol PLUS: "The Road Less Booked"

Submission for the **goSTOPS Marketing Case Competition 2026**. We chose the **Kasol PLUS** property (3–4 km before Kasol's main market) and built a three-slide, route-map style presentation: survey insight, marketing engines, and a strategy ecosystem.

**Team:** [add team name and members]  ·  **Institution:** [add]

## What to submit

| File | Purpose |
|---|---|
| `submission/goSTOPS_Kasol_PLUS_Slides_1-3.pptx` | The deck. Editable shapes and text, 16:9, auto-play animation on every slide |
| `submission/goSTOPS_Kasol_PLUS_Slides_1-3_static.pdf` | Static backup (no animation) for uploads that need a PDF |
| `submission/slide-previews/` | One JPG per slide |
| `analysis/Kasol_PLUS_strategy_scoring_backup_v2.xlsx` | Backup workbook: live scoring, cost and risk detail, survey counts, sources |

## The three slides

1. **Survey Map (consumer insight).** Seven respondents (six completed every question). Most had not heard of goSTOPS (4 of 7) and the biggest barrier is thin reviews and information (5 of 7). Instagram/YouTube is how they discover trips (6 of 7) and MakeMyTrip is where they book (6 of 7). Adds a stay-tier price ladder from our comparison chart and three sourced market stats.
2. **Growth Map (marketing engines).** Six engines (SEO & content, community, creator, experience, partnership, access & conversion) with 17 scored strategies, a prioritisation matrix and a top-7 list. Highest scores: guest reviews & UGC loop (76), referral & loyalty (75), college clubs and stay+trek bundles (73).
3. **Ecosystem Map (strategy architecture).** Central idea: *from a place to stay to a place worth travelling for.* Six pillars with 16 strategies borrowed from other industries or our own ideas. Top five: hero mountain photography (80), self-made travel vlogs (75), community rituals (72), end-to-end guest journey (72), segment packages (70). Metro ads (46) and the anime common room (51) are flagged "redesign before launch".

## Method

- **Survey:** Google Form, 31 questions, responses in `analysis/data/survey_responses.csv`. Every number on slide 1 is counted directly from this file by `build/analyse.py`.
- **Scoring:** each strategy is rated 1–10 per criterion and weighted to a score out of 100. Ratings are team estimates informed by cited research; edit the blue cells in the workbook and the scores update.
  - Slide 2 weights: booking potential 25 · audience fit 20 · feasibility 15 · cost/ROI 15 · scalability 15 · differentiation 10.
  - Slide 3 weights: booking potential 25 · Gen Z relevance 15 · cost-effectiveness 15 · scalability 15 · execution feasibility 15 · long-term brand value 15.
- **Sources:** dated and listed in the workbook's `Sources` sheet (Google Search Central, FINN Partners × GSIQ, Kantar × Google, Kofluence, afaqs, Skift, TechCrunch, Business Today, ETV Bharat, PIB and others).

## Honest limits (please read before presenting)

- **Small sample.** n = 7 is a pilot, not a statistically valid survey. The slide says so; present findings as directional.
- **Facts vs estimates.** Sourced facts carry a source and date. Ratings and cost figures (INR) are our estimates. A few ideas have no verified effectiveness data (Reddit, WhatsApp, retargeting, Zomato-style notifications, local celebration, anime-room appeal) and are marked as hypotheses.
- **Two scoring models.** Slides 2 and 3 use different criteria, stated in each footnote. Unify before submission if the organisers expect one model.
- **Deliverable 3 not included.** The case also asks for a campaign idea with 2–3 sample executions; this deck does not include that slide yet.
- **Privacy.** The CSV has timestamps and free-text answers but no names or contact details. Keep the repo private, or remove `analysis/data/survey_responses.csv` before making it public, unless respondents agreed to publication.

## Presenting

- Open the `.pptx` in **PowerPoint** and press Slideshow. Each slide's route draws itself and its stations appear in story order (about 13 seconds). Speaker notes hold a 60–90 second talk track.
- Fonts used: Arial Black (titles) and Calibri (body). If missing, PowerPoint substitutes similar fonts, so check the titles.
- Keynote and Google Slides may not reproduce the animations; use the PDF there.

## Rebuild from source

Needs Node 18+ (`pptxgenjs`, `sharp`, `react`, `react-dom`, `react-icons`) and Python 3 (`lxml`, `openpyxl`).

```bash
cd build
npm install
pip install -r requirements.txt
bash build.sh        # writes build/out/
```

`build/out/` and the generated backgrounds are git-ignored. The workbook written by `build.sh` has formulas without cached values; open it in Excel (or LibreOffice) once to calculate. The copy in `analysis/` is already calculated.

## Repository layout

```
submission/   deck (pptx), static PDF, slide previews
analysis/     backup workbook; data/ holds survey CSV, survey summary, strategy scores (JSON)
build/        scripts that generate the deck and workbook
```

The organisers' case brief is not included; see the competition page.
