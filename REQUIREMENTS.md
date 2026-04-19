# Requirements Document - Operational Dossier Portfolio

## 1.1 Project Overview

**Project**: Refactor sumeetdube.in from static HTML into a React SPA with "Operational Dossier" theme.
**Hosting**: Self-hosted NAS (static files only, no SSR, minimal server load).
**Target Audience**: Recruiters, hiring managers, engineering leads, peers, potential clients.
**Brand Story**: "Early-career backend engineer building real systems, deploying them in production, and thinking in terms of infrastructure, state, reliability, and product usefulness."

## 1.2 Functional Requirements

### FR-01: Navigation
- Consistent navbar across all pages with logo, nav links, theme toggle
- Mobile hamburger menu with slide-in drawer
- Active route indication
- Footer with navigation links + copyright

### FR-02: Pages & Routes
| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Mission Brief - hero, operational status, recommendations |
| `/about` | About | Subject Dossier - bio, education, philosophy, skills |
| `/projects` | Projects | Case Files - filterable project grid with modal details |
| `/experience` | Experience | Service Record - timeline with expandable entries |
| `/interview` | Interview | AI Debrief - chat interface with 3 modes |
| `/arcade` | Arcade | Lab - 2 embedded games (Neon Maze, Neon Runner) |
| `/contact` | Contact | Open Channel - form + quick links |
| `/workspace` | Workspace | Easter egg (hidden from nav) |
| `*` | 404 | Not Found page |

### FR-03: Dark/Light Mode
- Dark mode as default
- Toggle persisted in localStorage
- Falls back to `prefers-color-scheme` on first visit
- Logo and avatar swap per theme
- Smooth transition (200ms) on theme change

### FR-04: Onboarding Tour
- Auto-prompt on first visit (after 1.5s delay): "Want a quick tour?" with Start/Skip
- 7 guided stops highlighting key UI areas
- Completion stored in localStorage (`tour_completed`)
- Replay via "?" button in footer
- Simplified on mobile (fewer stops, bottom tooltips)

### FR-05: AI Interview Chat
- Full-height chat interface below navbar
- 3 conversation modes: Interview (Professional), Friendly (Casual), Tech (Technical)
- Chat history persisted in localStorage
- Calls `/api/interview` POST endpoint
- Typing indicator for AI responses
- Clear/refresh conversation option

### FR-06: Arcade Games
- 2 games: Neon Maze (THREE.js 3D), Neon Runner (2D canvas)
- Games remain standalone HTML, embedded via iframe
- Profile system + leaderboard (per-game localStorage)
- Device tilt controls (maze), tap/keyboard controls (runner)
- Back button returns to `/arcade`

### FR-07: Contact Form
- Fields: Name, Email, Message
- Backend: FormSubmit.co (Sumeetdube7@gmail.com)
- In-app success confirmation
- Quick links: Email, LinkedIn, GitHub

### FR-08: Analytics
- Umami analytics (existing setup, website ID: `25c88532-c668-48c6-b194-371974e6d1c7`)
- Track: page views, CTA clicks, form submissions, game interactions, chat messages

### FR-09: Floating Chat Button
- Fixed-position button to access AI Interview from any page
- Hidden when on `/interview` page
- Navigates to `/interview` on click

## 1.3 Non-Functional Requirements

### NFR-01: Performance
- Lighthouse Performance score > 90
- First Contentful Paint < 1.5s
- Total bundle < 150KB gzipped (excluding games)
- Lazy-load heavy routes (Interview, Arcade)
- Code-split vendor, motion, and page chunks
- Compress bg.jpg from 13MB to ~200KB WebP

### NFR-02: Responsiveness
- Mobile-first design
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Touch targets minimum 44x44px
- No hover-dependent interactions on mobile
- Uses `dvh` for full-height layouts

### NFR-03: Accessibility
- Lighthouse Accessibility score > 90
- Respect `prefers-reduced-motion` (disable decorative animations)
- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigable
- Color contrast ratios meeting WCAG AA

### NFR-04: SEO & Meta
- Meta title, description per page
- Open Graph tags for social sharing
- Favicon
- Semantic HTML structure

### NFR-05: Browser Support
- Chrome, Firefox, Safari, Edge (latest 2 versions)
- iOS Safari, Chrome Android

### NFR-06: Deployment
- Pure static output (no Node.js server)
- SPA fallback: nginx `try_files $uri $uri/ /index.html;`
- Long cache (1 year) on hashed assets, short cache (5 min) on index.html
- Optional gzip/brotli pre-compression

## 1.4 Content Inventory (from existing site)

### Personal Info
- Name: Sumeet Dube
- Role: Jr. Software Developer at Parkomate Solutions (June 2025 - Present)
- Location: Kisan Nagar-1, Thane, Maharashtra, India
- Phone: +91 9769796120, +91 8369810883
- Email: Sumeetdube7@gmail.com
- LinkedIn: /sumeetdube
- GitHub: /dsumeet14
- Tagline: "Software developer. UX thinker. AI explorer."

### Education (3 entries)
1. B.Tech CS (AI & ML), BVDU, Navi Mumbai - GPA 9.26
2. Higher Secondary, New Horizon Scholars School, Airoli - 80%
3. Secondary, Smt. Sulochanadevi Singhania, Thane - 93.4%

### Experience (8 entries)
1. Parkomate Solutions - Jr. Software Developer (June 2025 - Present)
2. Welco Systems Pvt Ltd - Software Developer Intern (June 2024 - Sep 2024)
3. VibeByte Media - Software Developer Intern (Jan 2024 - Mar 2024)
4. Sify Technologies Limited - Intern (Dec 2023 - Jan 2024)
5. DRDL, DRDO - Software Developer Intern (Jun 2023 - Jul 2023)
6. AIESEC Navi Mumbai - VP Marketing (Mar 2023 - May 2023)
7. AIESEC Navi Mumbai - Junior Executive (Feb 2023 - Aug 2023)
8. AASHMAN Foundation - Social Media Marketing Intern (Sept 2022 - Nov 2022)

### Projects (5 categories, 11 projects)
- AI/ML: Nutritional Diet Expert System, Waste Classification VGG16, Mammogram Segmentation
- Web Dev (PHP): Login System, Employee Management
- UX/UI: Coffee Shop App (Figma), CoffeeHouse Web Design (XD)
- HTML/CSS: CSE-AIML Department Website
- Python/Java: Shop Management (Java), Weather App (Python), Flowchart Drawer (Python)

### Recommendations (4)
1. Aryennh Bakal - Co-Founder, Leadzaar
2. Reshma Kanse - Assistant Professor, BVDU
3. Dr. Kamal K. Mehta - Vice Principal & HoD AIML, BVDU
4. Dr. Mohan Awasthy - Principal, BVDU

### Skills
- Python: 95%, AI/ML: 90%, MySQL: 85%, UX Design: 80%, Web Development: 88%

### Philosophy (4 tenets)
1. Production first
2. Clarity over cleverness
3. Systems, not features
4. UX is an engineering problem

### Assets to Migrate
- avatar.png, avatar_light.png, logo.png, logo-light.png, pp.png, bg.jpg (needs compression)
- Icons from assets/icons/
- Game HTML files: marble-maze.html, floppy-bird.html
