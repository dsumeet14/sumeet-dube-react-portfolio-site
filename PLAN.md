# Implementation Plan - Operational Dossier Portfolio

## Tech Stack

| Tool | Choice | Version | Reason |
|------|--------|---------|--------|
| Build | Vite + @vitejs/plugin-react | 6.x | Fast dev, static output |
| Framework | React (JSX) | 19.x | Component architecture |
| Styling | Tailwind CSS + CSS custom properties | 4.x | Utility-first, purged, theme tokens |
| Animation | motion (framer-motion) | 12.x | Scroll reveals, page transitions |
| Router | react-router-dom | 7.x | SPA routing, lazy routes |
| Carousel | embla-carousel-react | 8.x | Lightweight (4KB), touch-friendly |
| Icons | lucide-react | latest | Tree-shakeable, clean |
| Tour | @reactour/tour | 3.x | Onboarding spotlight |
| Fonts | Inter + JetBrains Mono | -- | Google Fonts CDN |

## Project Structure

```
sumeet_portfolio/
  public/
    assets/
      img/             (avatar.png, avatar_light.png, logo.png, logo-light.png, pp.png, bg.webp)
      icons/
    games/
      marble-maze.html
      floppy-bird.html
    favicon.ico
  src/
    main.jsx
    App.jsx
    index.css
    data/
      projects.js
      experience.js
      recommendations.js
      skills.js
      navigation.js
    theme/
      tokens.js
      ThemeContext.jsx
    hooks/
      useTheme.js
      useMediaQuery.js
      useReducedMotion.js
    components/
      layout/          (AppShell, Navbar, MobileNav, Footer, PageTransition)
      shared/          (DossierPanel, StatusBadge, TagChip, SkillBar, SectionHeader, Timestamp, Modal, Carousel, ThemeToggle, FloatingChatButton)
      tour/            (TourProvider)
    pages/
      HomePage.jsx, AboutPage.jsx, ProjectsPage.jsx, ExperiencePage.jsx,
      InterviewPage.jsx, ArcadePage.jsx, ContactPage.jsx, WorkspacePage.jsx, NotFoundPage.jsx
    pages/sections/
      hero/            (HeroBrief, OperationalStatus)
      about/           (BioSection, EducationTimeline, PhilosophyCards, SkillsGrid)
      projects/        (CaseFileCard, CategoryFilter, ProjectModal)
      experience/      (TimelineTrack, TimelineEntry)
      interview/       (ChatWindow, ChatMessage, ChatInput, ModeSelector)
      arcade/          (GameCard, GameEmbed)
      contact/         (ContactForm, QuickLinks)
      recommendations/ (RecommendationCard)
```

## Implementation Phases

### Phase 1: Foundation
1. Scaffold Vite + React project
2. Install all dependencies
3. Configure Tailwind v4
4. Create index.css with CSS custom property tokens (dark + light)
5. Create ThemeContext + useTheme + ThemeToggle
6. Create AppShell (Navbar, MobileNav, Footer)
7. Set up React Router with all routes (placeholder pages)
8. Add PageTransition with AnimatePresence

### Phase 2: Shared Components + Data Extraction
1. Build shared components: DossierPanel, StatusBadge, TagChip, SectionHeader, Timestamp, SkillBar, Modal
2. Build Carousel component using Embla
3. Extract all content from old site into src/data/ JS files

### Phase 3: Main Pages
1. HomePage: HeroBrief, OperationalStatus, RecommendationCarousel
2. AboutPage: BioSection, EducationTimeline, PhilosophyCards, SkillsGrid
3. ProjectsPage: CategoryFilter, CaseFileCard grid, ProjectModal
4. ExperiencePage: TimelineTrack with alternating entries + expand/collapse

### Phase 4: Interactive Features
1. InterviewPage: ChatWindow, ChatMessage, ChatInput, ModeSelector, localStorage persistence
2. ContactPage: ContactForm (FormSubmit.co), QuickLinks
3. FloatingChatButton: Fixed position, hidden on /interview

### Phase 5: Games + Easter Egg
1. Copy game HTML files to public/games/, update back buttons
2. ArcadePage: GameCard components
3. GameEmbed: iframe wrapper
4. WorkspacePage: Easter egg interactive items

### Phase 6: Polish & Optimization
1. Onboarding tour with @reactour/tour
2. Scroll-triggered animations (whileInView) on all sections
3. prefers-reduced-motion support
4. Responsive testing (375px, 768px, 1280px)
5. Image optimization (bg.jpg -> bg.webp)
6. Meta tags, OG tags, favicon
7. Lazy-load Interview + Arcade routes
8. Umami analytics script
9. NotFoundPage

### Phase 7: Build & Deploy
1. npm run build -> verify dist/ output
2. Test with npx serve dist (SPA fallback)
3. Deploy to NAS with nginx config

## Key Files to Reference (from old site)

| Old File | What to Extract |
|----------|----------------|
| sumeet_portfolio_old/index.html | Hero content, recommendations data, navigation |
| sumeet_portfolio_old/about.html | Bio, contact info, education, philosophy, skills |
| sumeet_portfolio_old/projects.html | All project data (11 projects, 5 categories) |
| sumeet_portfolio_old/experience.html | 8 experience entries with details |
| sumeet_portfolio_old/interview.html | Chat UI, API integration, localStorage keys |
| sumeet_portfolio_old/contact.html | Form action URL, quick links |
| sumeet_portfolio_old/games.html | Game descriptions |
| sumeet_portfolio_old/workspace.html | Easter egg interactions |
| sumeet_portfolio_old/scripts/script.js | Theme, typewriter, carousel, avatar flip, chat |
| sumeet_portfolio_old/styles/styles.css | Color tokens, animation keyframes |
| sumeet_portfolio_old/games/*.html | Copy to public/games/ |

## Verification Plan

1. `npm run dev` -- all routes render, no console errors
2. Theme toggle works, persists across refresh
3. Animations smooth (Chrome DevTools Performance, no jank)
4. Test at 375px (iPhone SE), 768px (iPad), 1280px (laptop)
5. Tour starts on first visit, skippable, replayable
6. Games load in iframe, back button works
7. Contact form submits to FormSubmit.co
8. Interview chat persists in localStorage
9. `npm run build` + `npx serve dist` -- SPA fallback works
10. Lighthouse: Performance > 90, Accessibility > 90
11. prefers-reduced-motion disables decorative animations
12. Keyboard navigation works for all interactive elements
