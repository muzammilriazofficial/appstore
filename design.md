# AppStore - Design Document

## Overview
A digital app store built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4. Displays a curated list of apps with categories, search, and detail pages.

## Pages

### Home Page (`/`)
- **Hero section** with tagline and search bar
- **Featured Apps** grid (4 cards, horizontal scroll on mobile)
- **Categories** section (grid of category cards with icons)
- **Top Rated** section (vertical list style)

### Category Page (`/category/[id]`)
- Category header with name and description
- Filtered app grid (sort by rating, name, or recently added)
- Breadcrumb navigation

### App Detail Page (`/app/[id]`)
- App icon, name, developer, rating badge
- Screenshots carousel (horizontal scroll)
- Description section
- Additional info (version, size, updated date, category)
- "Install" button (UI only, no backend)

## Data Model
```ts
interface App {
  id: string;
  name: string;
  icon: string;       // emoji fallback
  developer: string;
  category: string;
  rating: number;      // 1-5
  description: string;
  screenshots: string[]; // emoji placeholders
  version: string;
  size: string;
  updated: string;
  featured: boolean;
  topRated: boolean;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}
```

## Data
Hardcoded JSON in `src/lib/data.ts` — 12 apps across 4 categories (Productivity, Games, Education, Tools).

## UI / Components

| Component         | Description                                      |
|-------------------|--------------------------------------------------|
| `Navbar`          | Top bar with logo, search input, nav links       |
| `Hero`            | Hero section with headline + search              |
| `AppCard`         | Card showing icon, name, rating, category        |
| `AppGrid`         | Responsive grid wrapper for AppCards             |
| `CategoryCard`    | Card with icon, name, app count                  |
| `Screenshots`     | Horizontal scroll of screenshot thumbnails       |
| `RatingBadge`     | Star rating display (e.g. ★★★★☆)                |
| `Footer`          | Simple footer with links                         |
| `SearchBar`       | Input with icon, filters apps client-side        |

## Styling
- Tailwind CSS v4
- Color scheme: dark sidebar + white main (or clean white/light-gray)
- Subtle shadows and rounded corners on cards
- Responsive: mobile-first, breakpoints at sm(640), md(768), lg(1024)

## Routes
| Path                | Page          |
|---------------------|---------------|
| `/`                 | HomePage      |
| `/category/[id]`    | CategoryPage  |
| `/app/[id]`         | AppDetailPage |
| `/search?q=query`   | SearchPage    |

## Future Considerations
- Real API integration
- User authentication
- Install tracking
- Dark mode toggle
