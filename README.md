# Patchwork

Patchwork is a QA automation product in development. This repository collects the interactive prototype, product plans, market research, and QA evidence to date. The prototype uses simulated agents, tests, findings, and approvals.

## Preview

Run these commands from the repository root with Node.js installed.

```sh
cd patchwork-prototype
npm run preview
```

Open [the pixel agent office](http://127.0.0.1:4317/#/office) or the [3D landing page](http://127.0.0.1:4317/landing.html). The checked-in demo files are ready to serve. To rebuild the landing page, run `npm ci` and then `npm run build` in `patchwork-prototype`. Run `python make-office.py` there to regenerate the embedded pixel office.

## Project records

- [Current product and delivery plan](patchwork-plan/PRODUCT_AND_DELIVERY_PLAN.md)
- [Feature catalogue](patchwork-plan/FEATURE_CATALOG.md)
- [Competitive research](patchwork-plan/COMPETITIVE_RESEARCH_2026-10-11.md)
- [Prototype QA report](patchwork-prototype/QA_REPORT.md)
- [Landing page QA](patchwork-prototype/LANDING_QA.md)
- [Screenshots and run results](patchwork-prototype-checks/)

The prototype and standalone pixel office QA scripts at the repository root use Playwright. With Playwright and its Chromium browser installed, run them with Node.js. Start the preview first for the prototype QA script. The screenshots and JSON results are historical evidence.
