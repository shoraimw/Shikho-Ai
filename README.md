# ShikhoAI — Learning Universe

**Team:** Neural Nexus  
**Competition:** Aethermind 2026 · BRAC University Computer Club  
**Track:** Education (EdTech)  
**SDG alignment:** UN Sustainable Development Goal 4.1 — Quality Education

> Don't just study. Explore, understand, and master.

ShikhoAI is a game-inspired learning platform concept for Bangladeshi students. It turns learning into an explorable universe with interactive subject zones, short challenges, visual experiments, progress feedback, and a bilingual learning-companion concept.

## Round 1 prototype status

This repository currently contains a **frontend-only, static prototype** for the Aethermind Round 1 submission.

The interface demonstrates:
- A game-inspired learning universe with five clickable destinations.
- Science Lab: a rule-based Newton's second-law visual experiment.
- Math Arena: a simple interactive arithmetic gate.
- Alo Mentor: a scripted chat experience to demonstrate the intended bilingual tutor interaction.
- Challenge Zone: a sample multiple-choice learning quest.
- Progress Observatory: illustrative skill-mastery indicators.
- Responsive layouts and a 3D-inspired / lightweight visual mode.

**Important:** All learner statistics, progress indicators, quiz content, and mentor responses in this Round 1 prototype are illustrative demo content. There is no live AI model, API integration, backend, authentication, or database in this version. The prototype must not be presented as a production-ready learning service.

## Run locally

Requirements: Node.js 18 or newer and npm.

1. Run `npm install`.
2. Run `npm run dev`.
3. Open the local URL printed by Vite.

To create a production build, run `npm run build`, then `npm run preview`.

## Technology

- React
- Vite
- CSS (responsive layouts, gradients, transitions, and CSS-based 3D styling)
- Google Fonts: Space Grotesk, DM Sans, and Hind Siliguri

## Planned product direction

The longer-term product direction is a personalized learning experience with curriculum-grounded explanations, adaptive practice, misconception detection, spaced revision, Bangla/English support, and learning analytics. These are planned capabilities, not implemented features in this Round 1 frontend.

The intended build plan, subject to the Aethermind competition schedule, is to implement and test backend, database, and AI functionality only during the officially permitted product-building window.

## AI and third-party tool disclosure

- **OpenAI ChatGPT:** used as an AI-assisted development tool for frontend planning, code scaffolding, UI copy, and implementation support.
- **Vite and React:** used to build and run the frontend prototype.
- **Google Fonts:** used for typography.
- No external AI API or AI model is called by this Round 1 prototype.

## License

This project is released under the MIT License. See [LICENSE](./LICENSE).

## Publish the public prototype

The repository includes a GitHub Pages deployment workflow at `.github/workflows/deploy-pages.yml`.

Before the first deployment, the repository owner must enable Pages once:
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** and save.
3. Open **Actions → Deploy ShikhoAI to GitHub Pages** and rerun the workflow (or push a new commit).

After a successful deployment, the expected public URL is:

`https://shoraimw.github.io/Shikho-Ai/`

The URL is not live until the Pages workflow completes successfully.
