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
