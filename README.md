# ShikhoAI — Learning Universe

**Team:** Neural Nexus  
**Competition:** Aethermind 2026 · BRAC University Computer Club  
**Track:** Education (EdTech)  
**SDG alignment:** UN Sustainable Development Goal 4 — Quality Education

> Don't just study. Explore, understand, and master.

ShikhoAI is a game-inspired learning platform concept for students. It turns learning into an explorable universe with animated subject portals, interactive experiments, short challenges, revision tools, focus sessions, and a bilingual learning-companion experience.

## Current prototype

This repository contains a **frontend prototype** built with React and Vite.

### Implemented experiences

- **Cinematic learning universe:** layered starfields, animated auroras, shooting stars, glowing portals, and depth-based hover/route transitions.
- **Three.js Planetarium:** real-time WebGL models of all eight planets, procedural surface textures, Saturn's rings, orbital paths, click-to-inspect planet profiles, speed controls, pause/resume, and discovery XP.
- **Science Lab:** adjustable force and mass controls with a live Newton's second-law calculation and animated object movement.
- **Biology Cell Lab:** an interactive animal-cell model with selectable organelles, explanations, analogies, and exploration rewards.
- **Math Arena:** multi-question practice with answer validation, worked explanations, and a score summary.
- **Alo study companion:** Bangla/English language toggle, a broader bilingual topic guide for Physics, Biology, Chemistry, Mathematics, English and digital safety, quick prompts, and chat-style interaction. This is an offline prototype tutor, not a live AI model.
- **Expanded Memory Garden:** 12 active-recall cards across six subject areas, with persistent mastery tracking.
- **Quiz Galaxy:** timed subject-based challenges in Physics, Biology, Mathematics, and Digital Skills; three difficulty levels; hints; 50:50 power-up; combo streaks; instant explanations; answer review; weak-topic recommendations; and local best-score tracking.
- **Demo league:** sample leaderboard entries are explicitly labelled as local prototype data, not live player rankings.
- **Memory Garden:** flip-style flashcards, active-recall prompts, and deck progress.
- **Focus Mode:** 15-, 25-, and 45-minute focus sessions with pause, reset, and completion rewards.
- **Progress Observatory:** XP, learning streak, skill indicators based on completed activities, achievements, and next-step suggestions.
- **Persistent game progress:** planet discoveries, Biology cell exploration, Chemistry and English lesson completion, and mastered flashcards are saved together in the browser. One-time learning rewards cannot be repeatedly collected; quiz and maths challenge rewards are limited to one claim per mode each day.
- **Progress-driven dashboard:** recommended missions, subject progress, learning-path completion, and activity summaries update from the learner's saved progress. Focus time records the actual completed session length.
- **Personal onboarding:** learner display name and level selection.
- **Local persistence:** demo XP, streak, and activity values are stored in the browser using localStorage.
- **Responsive layout:** desktop, tablet, and mobile navigation and layouts.

### Prototype limitations

This is not yet a production learning service:
- Alo uses local example responses; no live AI model or external AI API is connected.
- Progress, achievements, and learning records are demo data stored locally in the browser, not synced to a server.
- There is no user authentication, shared database, teacher dashboard, or cloud progress sync yet.
- Learning content is a small demonstration set and needs curriculum review before educational release. The progress and rewards system is a local prototype mechanism, not a secure anti-cheat or server-verified record.

## Run locally

Requirements: Node.js 18 or newer and npm.

1. Run `npm install`.
2. Run `npm run dev`.
3. Open the local URL printed by Vite.

To create a production build, run `npm run build`, then `npm run preview`.

## Technology

- React 18
- Vite 6
- Three.js for interactive WebGL planetary scenes
- Framer Motion for transitions and motion
- Lucide React for icons
- CSS with responsive layouts, gradients, animations, and UI polish around the 3D scene
- Browser localStorage for prototype progress

## AI and third-party tool disclosure

- **OpenAI ChatGPT:** used as an AI-assisted development tool for planning, code scaffolding, UI copy, and implementation support.
- **Framer Motion and Lucide React:** used for UI motion and iconography.
- **Google Fonts:** used for typography.
- No external AI model is called by this frontend prototype.

## Aethermind phase guardrail

For the December 5 Round 1 submission, this repository is intentionally limited to a static frontend prototype and documentation. The official rulebook permits the frontend mockup during the Round 1 window but prohibits backend logic, database schemas, API integrations, and AI/ML implementations before **December 11, 2026 at 12:00 PM**. Keep this repository frontend-only until that build window opens.

## Deployment

The intended hosting platform is Vercel. When the Vercel project is connected to this GitHub repository and its production branch is `main`, pushes to `main` can trigger automatic deployments. The Vercel project and deployment are managed in the hosting account that owns them.

## License

This project is released under the MIT License. See [LICENSE](./LICENSE).
