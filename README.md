# Shivakumar — AI & ML Developer Portfolio

Personal portfolio website for **Shivakumar**, a second-year B.Tech Computer Science and Engineering (AI & ML) student at **REVA University, Bangalore**, built with Next.js (App Router), TypeScript, Tailwind CSS v4, Lucide React, and Motion.

## Features

- **Obsidian & Acid-Lime Design System with Dual Theme Toggle**: Dark mode by default (`#050505` / `#0F1012` / `#C8FF00`) with a persisted light/dark mode switch (`localStorage`).
- **Interactive Bubble Cursor Effect**: Lightweight, non-blocking (`pointer-events-none`) canvas particle trail that spawns glowing acid-lime bubbles on mouse movement, automatically disabled on touch devices and when `prefers-reduced-motion` is enabled.
- **Signature Motion System**: Page-load docking ring sequence, continuous scroll-linked vertical light conduit, mechanical damped-spring focus entrances, and a perspective-tilting live workflow simulator.
- **Interactive Portfolio Sections**:
  - **Hero, Profile Photograph & Live Workflow Window**: Two-column hero featuring Shivakumar's introduction, actions, social links, and right-aligned personal profile frame (`/images/shivakumar-profile.png`) with an animated glowing border and gentle floating motion, above the interactive perspective-tilting workflow simulator.
  - **About & Education**: Scroll-expanding architectural plate highlighting academic focus at REVA University, Bangalore.
  - **Technical Skills & Tuesday Dashboard**: Categorized skills (Programming, Web Development, AI & ML, Database, Tools) paired with interactive weekly throughput charts and filterable execution logs.
  - **Projects Showcase**: Category filtering (`All`, `AI & ML`, `Full-Stack`, `Productivity`) and accessible project detail dialogs for LearnSense, RoadSafe AI Dashboard, TaskFlow Pro, and Hotel Reservation System.
  - **Resume & Workflow Estimator**: Structured resume preview, downloadable PDF, in-browser PDF replacement preview, and an interactive acid-lime automation hours estimator that prefills the contact form.
  - **Validated Contact Form**: Full client-side validation with accessible inline feedback and direct links to Email, GitHub, and LinkedIn.

## Project Structure

```text
app/
  globals.css          # Tailwind v4 setup with @custom-variant dark & typography tokens
  layout.tsx           # Root layout, Google Fonts, SEO metadata, JSON-LD, theme init
  page.tsx             # Home page entry
components/
  AboutExpandingPlate.tsx
  BubbleCursor.tsx
  ContactAndFooter.tsx
  HeroWorkflowWindow.tsx
  IntroSequence.tsx
  LightStream.tsx
  MechanicalFocus.tsx
  Navbar.tsx
  PortfolioShell.tsx
  ProjectsSection.tsx
  ResumeAndEstimator.tsx
  SkillsAndDashboard.tsx
  ThemeProvider.tsx
data/
  portfolio.ts         # Structured profile, education, skills, projects, workflows
lib/
  portfolio-logic.ts   # Pure filtering, estimator math, bubble cursor & validation logic
  portfolio-logic.test.ts
public/
  images/
    shivakumar-profile.png
  Shivakumar_Resume.pdf
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Running Tests & Production Build

```bash
# Run pure logic unit tests
npx tsx --test lib/portfolio-logic.test.ts

# Lint & type-check / build
npm run lint
npm run build
```

## Replacing the Resume PDF

Replace `public/Shivakumar_Resume.pdf` with your updated resume PDF (keeping the same filename), or update `PROFILE.resumePath` in `data/portfolio.ts`.

## Deploying to Vercel

1. Push this repository to GitHub (`https://github.com/shivutengali61-crypto`).
2. Import the repository in [Vercel](https://vercel.com) — Next.js App Router is detected automatically with zero extra configuration.
3. Optional: set `APP_URL` in Vercel environment variables to your production domain for canonical OpenGraph URLs.
