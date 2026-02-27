# Kodesheet Website

Marketing website for [Kodesheet](https://kodesheet.com) — a cloud-native EdTech platform offering self-paced courses and live video workshops for developers.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Inter (via `next/font/google`)

## Prerequisites

- Node.js 18.17 or later
- npm 9 or later

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-org/kodesheet-website.git
cd kodesheet-website
npm install
```

## Running the App

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app hot-reloads on file changes.

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── app/                     # Next.js App Router pages
│   ├── layout.tsx           # Root layout (font, Navbar, Footer)
│   ├── page.tsx             # Homepage
│   ├── courses/page.tsx
│   ├── workshops/page.tsx
│   ├── pricing/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── not-found.tsx
│   └── globals.css
├── components/
│   ├── layout/              # Navbar, Footer, MobileMenu
│   ├── ui/                  # Button, Badge, GlassCard, Input, Avatar, ...
│   ├── cards/               # CourseCard, WorkshopCard, TestimonialCard, ...
│   ├── sections/            # Page-level sections (home/, courses/, workshops/, ...)
│   └── effects/             # GlowOrb, GridBackground
├── lib/
│   ├── types/               # TypeScript interfaces
│   ├── data/                # Mock data (courses, workshops, testimonials, team)
│   ├── utils/cn.ts          # Tailwind class merger utility
│   └── constants/           # Navigation links, site config
└── hooks/                   # useScrollPosition, useIntersectionObserver, useMediaQuery
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing homepage |
| `/courses` | Course catalog with category and level filters |
| `/workshops` | Upcoming live workshops and past recordings |
| `/pricing` | Per-item pricing model explanation and FAQ |
| `/about` | Team and mission |
| `/contact` | Contact form |

## Design Tokens

Defined in `tailwind.config.ts` under `theme.extend.colors.brand`:

| Token | Value | Usage |
|-------|-------|-------|
| `brand-bg` | `#0A0A0F` | Page background |
| `brand-surface` | `#12121A` | Cards, panels |
| `brand-border` | `#1E1E2E` | Dividers, card borders |
| `brand-accent` | `#6C63FF` | Primary CTA, active states |
| `brand-highlight` | `#00D4FF` | Secondary accent, free badges |
| `brand-text` | `#F0F0FF` | Primary text |
| `brand-muted` | `#A0A0C0` | Secondary text |

## Customisation

### Updating mock data

Edit the files in `src/lib/data/` to change courses, workshops, testimonials, or team members. Each file exports a typed array matching the interfaces in `src/lib/types/`.

### Site config

Update `src/lib/constants/site.ts` to change the site name, description, URL, email, and social links.

### Navigation

Edit `src/lib/constants/navigation.ts` to add or remove nav items and footer links.
