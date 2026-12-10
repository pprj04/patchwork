# Patchwork connected design prototype

## Interactive 3D landing page

Open `http://127.0.0.1:4317/landing.html`. The existing `#/landing` route also opens this page, and the workspace sidebar includes a Product landing link.

The landing page introduces all five agents through a procedural 3D office, selectable agent profiles, camera controls, a pausable checkout demo, sample evidence, and a product FAQ. The demo is illustrative and makes no external website or model requests.

Source: `src/landing.jsx`, `src/OfficeScene.jsx`, `src/agents.js`, and `src/landing.css`. Build with `npm install` then `npm run build`. Start the loopback-only static preview using `npm run preview`. The existing static prototype is preserved in `dist`; the build only writes its landing assets. Space Grotesk is hosted locally with its OFL licence under `dist/fonts`.

See `LANDING_DESIGN.md` and `LANDING_QA.md` for design decisions and checks.

A browser-based alternative to a Figma prototype. Start at `dist/index.html` through a local static server. The app opens on the pixel office; **All pages** links to the full screen collection.

All projects, users, integrations, tests, findings, diffs, and results are illustrative. No real website tests, authentication, repository changes, notifications, or scheduled jobs occur. Input is stored in the current browser session only. Do not enter credentials or private data.

## Main flows

- Projects → create project → environment settings → new mission → pixel office.
- Missions → mission detail → agent inspector → test library.
- Failed test → run evidence → finding → candidate fix → review → report.
- Schedules, requirements, integrations, team, account, model/runner settings, audit, and usage.
- Landing page, sign-in, invitation, onboarding, blocked mission, and sanitized report views.

The existing pixel-office artwork and movement are preserved in `dist/office.html`. `make-office.py` regenerates that embedded view from the original visualization file. The site itself has no dependency installation or build step.

The current roadmap is in [Product and delivery plan](../patchwork-plan/PRODUCT_AND_DELIVERY_PLAN.md).
