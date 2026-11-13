# Shivansh Rajput — Portfolio

A production-grade personal portfolio built with modern web technologies.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes (Dark/Light)
- **Command Menu**: cmdk

## Features

- Dark / Light theme toggle
- Command palette (Ctrl+K / ⌘K)
- Scroll progress bar
- Section navigation with active state
- Animated counters
- Responsive design (mobile-first)
- SEO optimized (metadata, OpenGraph, sitemap, robots.txt)
- Professional loading screen
- Back to top button
- Keyboard accessible

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com):

```bash
npx vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## Automatic Resume and Project Sync

The `Sync resume and GitHub portfolio` GitHub Actions workflow checks the
public Google Drive resume and matching public GitHub repositories hourly.
It updates the generated portfolio data for skills, experience, projects,
project README summaries, repository languages/stars, and certifications
listed in the resume. Details missing from the resume or README are preserved
from the existing project entries.

Replace the PDF in Google Drive using **Manage versions** so its existing file
link stays the same. The workflow can also be started manually from the
repository's **Actions** tab. It commits generated changes only when the
source data changes.

For reliable Vercel deployment after an automated data update, create a
Deploy Hook in the Vercel project settings and save its URL as the GitHub
Actions repository secret `VERCEL_DEPLOY_HOOK`. Ensure GitHub Actions has
read/write repository contents permission. The workflow calls the hook after
it commits an update. Without the secret, deployments depend on the
repository's existing Git integration behavior.

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page
│   ├── globals.css         # Design tokens & styles
│   ├── not-found.tsx       # 404 page
│   ├── sitemap.ts          # Dynamic sitemap
│   └── manifest.ts         # PWA manifest
├── components/
│   ├── layout/             # Header, Footer, ScrollProgress, BackToTop
│   ├── sections/           # Hero, About, TechStack, Projects, etc.
│   ├── command-menu.tsx    # Ctrl+K command palette
│   ├── theme-toggle.tsx    # Dark/Light toggle
│   ├── loading-screen.tsx  # Loading animation
│   ├── section-heading.tsx # Reusable heading
│   └── animated-counter.tsx
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities, constants, animations
└── types/                  # TypeScript interfaces
```

## License

MIT
