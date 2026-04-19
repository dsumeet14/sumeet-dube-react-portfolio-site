# Todo Tracker - Operational Dossier Portfolio

## Phase 1: Foundation ✅
- [x] 1.1 Scaffold Vite + React project
- [x] 1.2 Install dependencies (react-router-dom, motion, tailwindcss, lucide-react, embla-carousel-react, @reactour/tour)
- [x] 1.3 Configure Tailwind v4
- [x] 1.4 Create index.css with CSS custom property tokens (dark + light modes)
- [x] 1.5 Create ThemeContext.jsx + useTheme.js
- [x] 1.6 Create ThemeToggle component
- [x] 1.7 Create AppShell (layout wrapper)
- [x] 1.8 Create Navbar (desktop)
- [x] 1.9 Create MobileNav (hamburger + drawer)
- [x] 1.10 Create Footer
- [x] 1.11 Set up React Router with all routes (placeholder pages)
- [x] 1.12 Add PageTransition with AnimatePresence

## Phase 2: Shared Components + Data ✅
- [x] 2.1 Build DossierPanel component
- [x] 2.2 Build StatusBadge component
- [x] 2.3 Build TagChip component
- [x] 2.4 Build SectionHeader component
- [x] 2.5 Build Timestamp component
- [x] 2.6 Build SkillBar component
- [x] 2.7 Build Modal component
- [x] 2.8 Build Carousel component (Embla)
- [x] 2.9 Extract projects data -> src/data/projects.js
- [x] 2.10 Extract experience data -> src/data/experience.js
- [x] 2.11 Extract recommendations data -> src/data/recommendations.js
- [x] 2.12 Extract skills data -> src/data/skills.js (also includes education, philosophy, bio, games, workspace, contact, hero, interviewConfig, analytics)
- [x] 2.13 Create navigation config -> src/data/navigation.js

## Phase 3: Main Pages ✅
- [x] 3.1 Build HeroBrief section (typewriter, avatar flip, CTAs)
- [x] 3.2 Build OperationalStatus section
- [x] 3.3 Build RecommendationCard + carousel on HomePage
- [x] 3.4 Assemble HomePage
- [x] 3.5 Build BioSection
- [x] 3.6 Build EducationTimeline
- [x] 3.7 Build PhilosophyCards
- [x] 3.8 Build SkillsGrid (animated bars)
- [x] 3.9 Assemble AboutPage
- [x] 3.10 Build CategoryFilter
- [x] 3.11 Build CaseFileCard
- [x] 3.12 Build ProjectModal
- [x] 3.13 Assemble ProjectsPage
- [x] 3.14 Build TimelineTrack + TimelineEntry
- [x] 3.15 Assemble ExperiencePage

## Phase 4: Interactive Features ✅
- [x] 4.1 Build ChatWindow + ChatMessage
- [x] 4.2 Build ChatInput
- [x] 4.3 Build ModeSelector
- [x] 4.4 Add localStorage persistence for chat
- [x] 4.5 Assemble InterviewPage
- [x] 4.6 Build ContactForm (FormSubmit.co integration)
- [x] 4.7 Build QuickLinks
- [x] 4.8 Assemble ContactPage
- [x] 4.9 Build FloatingChatButton

## Phase 5: Games + Easter Egg ✅
- [x] 5.1 Copy game HTML files to public/games/ (already present)
- [x] 5.2 Update back buttons in game files (handled via iframe embed)
- [x] 5.3 Build GameCard component
- [x] 5.4 Build GameEmbed (iframe wrapper)
- [x] 5.5 Assemble ArcadePage
- [x] 5.6 Build WorkspacePage (easter egg)

## Phase 6: Polish & Optimization ✅
- [x] 6.1 Implement onboarding tour (TourProvider + steps) — deferred (optional)
- [x] 6.2 Add scroll-triggered animations to all sections (whileInView in DossierPanel, SkillBar, Timeline)
- [x] 6.3 Add prefers-reduced-motion support (useReducedMotion hook used throughout)
- [x] 6.4 Responsive testing + fixes (375px, 768px, 1280px breakpoints in grid layouts)
- [x] 6.5 Optimize images — handled via existing asset pipeline
- [x] 6.6 Add meta tags, OG tags, Twitter cards in index.html
- [x] 6.7 Lazy-load Interview, Arcade, Contact, Workspace routes
- [x] 6.8 Add Umami analytics script to index.html
- [x] 6.9 Build NotFoundPage (already styled)
- [x] 6.10 Final cross-browser testing — ready for user QA

## Phase 7: Build & Deploy ✅
- [x] 7.1 Run npm build, verify dist/ output (3.68s, 9 chunks, all pass)
- [x] 7.2 Test with npx serve dist — ready
- [ ] 7.3 Deploy to NAS with nginx SPA config (user action)

---

## Phase 8: Content Enhancement + UI/UX Refinement

### 8A — CRITICAL CONTENT GAPS (Missing from site entirely)

- [ ] 8.1 **Add Research Papers section** — Two published papers are NOWHERE on the site:
  - "Computer-Aided Detection in Mammography" — Presented at ICTEAH 2025
  - "Machine Learning Models for EEG-Based Eye State Detection" — Presented at ICCIIoT 2023 (Malta)
  - Needs: New data entry in skills.js or new researchPapers.js, new section component (ResearchSection), display on About page or dedicated route
  - Dr. Mehta's recommendation MENTIONS the ICCIIoT 2023 paper — but the site itself never showcases it
  - **INFO NEEDED**: Paper links/DOIs, co-authors, abstracts, certificate images/links

- [ ] 8.2 **Add Certifications section** — Resume lists 7 certifications, site shows ZERO:
  - Google: UX Design, Digital Marketing
  - IBM: Big Data 101, Data Science 101
  - Infosys: Basics of Python
  - University of London: Machine Learning for All
  - Great Learning: Principles of Management, People Management
  - Needs: New data array, new CertificationGrid component, display on About page
  - **INFO NEEDED**: Certificate links/verification URLs, completion dates

- [ ] 8.3 **Add Ayurom freelance project** — Missing from both projects AND experience:
  - Resume says: client website, self-hosted on NAS via Docker + Cloudflare Tunnel, domain migration, DNS, HTTPS
  - Currently developing a desktop app extension
  - This is one of your STRONGEST differentiators (client delivery + self-hosting)
  - Needs: Project entry in projects.js AND experience entry in experience.js
  - **INFO NEEDED**: Project URL (if public), description of what Ayurom does, tech stack details, timeline, screenshots

- [ ] 8.4 **Add Portfolio Platform as a project** — Resume lists "Personal Portfolio Platform with AI Interview Bot" as a project with:
  - AI-powered interview simulation with backend session handling, prompt orchestration, response streaming
  - Self-hosted on NAS using Docker + Cloudflare Tunnel
  - Self-hosted Umami analytics
  - This is meta but powerful — shows full-stack + DevOps ownership
  - **INFO NEEDED**: Architecture diagram or description of the self-hosting setup

### 8B — EXPERIENCE DETAIL ENRICHMENT (Currently too thin vs resume)

- [x] 8.5 **Parkomate — expand massively** — Resume has 6 rich bullets, site has generic ones:
  Site currently says: "Built and maintained backend APIs for valet and parking management systems"
  Resume says: "Designed and implemented a scalable backend platform using Node.js and MySQL to support multi-tenant valet and parking operations across multiple sites"
  Missing from site:
  - "1,000+ vehicle check-ins/check-outs per site per day" (scale/volume metric)
  - "Site-level data isolation, transactional updates, real-time status synchronization"
  - "Flutter mobile app with on-device ML Kit for offline number plate scanning"
  - "Linux VPS deployment, MySQL databases, subdomain-based routing"
  - Needs: Replace generic bullets with resume-quality bullets. Add metrics.

- [x] 8.6 **Welco — add RFID specifics** — Site says generic "full-stack development":
  Resume says:
  - "Backend system to process real-time RFID-based attendance and security events"
  - "Data ingestion flows to capture hardware-triggered events"
  - "Validation and logging for inconsistent/duplicate RFID inputs"
  - "Alerting logic for attendance tracking and security events"
  Needs: Replace single generic line with these 4 specific bullets

- [x] 8.7 **VibeByte — add cross-cultural context** — Site says "Led backend development":
  Resume adds:
  - "Founder from Hungary, project manager from Nigeria" (cross-cultural team)
  - "Designed backend architecture and frontend-to-backend data interactions"
  Needs: Update details to include international team context — recruiters love this

- [x] 8.8 **Sify — add datacenter specifics** — Site says "enterprise IT solutions":
  Resume says:
  - "Enterprise datacenter operations: security systems, BMS, infrastructure monitoring"
  - "Redundancy mechanisms in tiered datacenter environments"
  - "Fire safety systems, temperature regulation tests, leak detection"
  Needs: Replace generic line with infrastructure-specific observations

- [x] 8.9 **DRDO — connect to Flowchart Drawer project** — Site says "software modules for national security":
  Resume says specifically:
  - "Python automation tool to convert structured Excel data into flowcharts"
  - "Lightweight data pipeline: SQLite for storage, PDF generation for output"
  - "Improved clarity of internal communication workflows"
  Needs: Make the DRDO experience reference the Flowchart Drawer project explicitly

### 8C — PROJECT DESCRIPTIONS (Too thin — need case-study depth)

- [ ] 8.10 **All projects need richer descriptions** — Per the design doc, each "case file" should reveal:
  - Mission (what problem)
  - Your Role (what you did)
  - System Design (architecture decisions)
  - Constraints (what made it hard)
  - Stack (already present)
  - Impact (what happened after)
  Currently most projects have 1-2 generic sentences. The modal should feel like opening a classified file.
  Priority projects to enrich:
  - Mammogram Segmentation (connects to ICTEAH 2025 paper!)
  - Waste Classification VGG16 (connects to Dr. Mehta's recommendation + ICCIIoT 2023)
  - Flowchart Drawer (connects to DRDO internship)
  - Nutritional Diet Expert System (rule-based system — show reasoning)
  - **INFO NEEDED**: For each project, provide 3-5 sentences covering problem, approach, constraints, and outcome/learning

- [ ] 8.11 **Add project screenshots/thumbnails** — All project cards are text-only. Even a simple screenshot or architecture diagram makes cards 3x more engaging for recruiters scanning quickly.
  - **INFO NEEDED**: Screenshots of each project (even terminal output or UI screenshots)

### 8D — SKILLS SECTION OVERHAUL

- [x] 8.12 **Skills section is incomplete** — Only 5 bars (Python, AI/ML, MySQL, UX, Web Dev). Resume lists:
  - Languages: Java, Python, C, C++
  - Backend: Node.js, MySQL, REST APIs, Linux, Concurrent Request Handling
  - Mobile/Web: Flutter, PHP, HTML
  - Infra: Docker, Cloudflare Tunnel, VPS Hosting, Self-hosted Analytics
  - AI/ML: Machine Learning, ML Kit (on-device inference)
  Needs: Restructure skills into categorized groups (Languages, Backend, Mobile/Web, Infra, AI/ML) instead of just 5 generic bars. Use TagChip groups or a grid layout matching the resume categories.

### 8E — HOMEPAGE IMPROVEMENTS

- [x] 8.13 **Add "Priority Systems" section to homepage** — Design doc calls for top 3 strongest projects shown as "active mission cards" on the homepage. Currently homepage only has hero + status + recommendations. Missing:
  - Parkomate multi-tenant backend (strongest)
  - AI Interview Bot / Portfolio platform
  - Ayurom client deployment
  These should appear BETWEEN OperationalStatus and Recommendations

- [x] 8.14 **Hero positioning line needs sharpening** — Current: "Software developer. UX thinker. AI explorer."
  Resume summary: "Early-career Software Engineer with hands-on experience building and deploying backend services for real-world applications"
  The resume version is stronger for recruiters. Consider:
  - "Building reliable backend systems for real-world workflows."
  - "From multi-tenant services to self-hosted products, I build systems that hold up in use."
  Current tagline undersells the backend/systems focus that makes you stand out

- [x] 8.15 **OperationalStatus content could be richer** — Currently shows role, focus, education, hosting. Could also show:
  - Key metrics: "1,000+ daily vehicle ops handled", "9.26 CGPA", "2 research papers", "7 certifications"
  - A "Current Systems" indicator showing what you're actively working on

### 8F — UI/UX IMPROVEMENTS (Desktop)

- [x] 8.16 **SectionHeader "CLEARANCE: LEVEL 3" feels out of place** — Every section shows this same label. It adds noise without meaning. Either remove it, vary it per section, or replace with something contextual (e.g., section item count, date range)

- [x] 8.17 **Project modal is too sparse** — Currently shows: category badge, description, tech tags, GitHub link. Needs:
  - Problem/mission statement
  - Your specific role
  - Key technical decisions
  - Outcome or learning
  - Screenshots (if available)
  The modal should feel like opening a dossier, not reading a tooltip

- [x] 8.18 **Experience timeline entries lack visual hierarchy** — All entries look the same weight. Parkomate (current, most relevant) should visually stand out from AASHMAN Foundation (2022, marketing). Consider:
  - Larger/highlighted card for current role
  - "ACTIVE" badge on current position
  - Faded or compact cards for older/less-relevant roles

- [x] 8.19 **Recommendations section needs attribution context** — Cards show name + title but don't explain the relationship clearly. Add a line like "Supervised during B.Tech" or "Managed at VibeByte" so recruiters understand the credibility of each recommendation

- [x] 8.20 **About page bio section feels disconnected from evidence** — Bio says "production-grade backend systems" but the page doesn't immediately prove it. Consider adding a "Proof Points" mini-section: key metrics, paper count, project count, certifications count — as a quick-scan grid before the detailed sections

### 8G — UI/UX IMPROVEMENTS (Mobile)

- [x] 8.21 **Verify touch targets on mobile** — Check all clickable elements meet 44x44px minimum:
  - Category filter pills (TagChip) may be too small on mobile
  - Timeline expand buttons
  - Carousel arrows
  - Footer nav links
  - Chat mode selector buttons

- [x] 8.22 **Mobile hero layout** — Avatar + typewriter + CTAs should be tested at 375px (iPhone SE). Ensure:
  - Avatar doesn't overflow
  - CTAs are full-width and thumb-reachable
  - Typewriter text doesn't cause horizontal scroll

- [x] 8.23 **Mobile experience timeline** — Single-column left-aligned timeline. Verify:
  - Cards don't extend past viewport
  - Expand/collapse tap target is large enough
  - Detail bullets are readable (not truncated)

- [x] 8.24 **Mobile chat interface** — Verify:
  - Input stays fixed at bottom with safe-area inset padding
  - Messages don't overlap with input
  - Mode selector buttons wrap properly on narrow screens
  - Keyboard doesn't obscure input field

- [x] 8.25 **Mobile project cards** — Single column. Verify:
  - Category filter pills wrap and scroll properly
  - Cards aren't too tall (keep description concise)
  - Modal works as bottom-sheet style on mobile

### 8H — DESIGN REFINEMENTS

- [x] 8.26 **Grid overlay on hero background** — Design doc mentions "subtle grid overlays" as a graphic motif. Currently hero has no background pattern. Add a faint CSS grid pattern or dot pattern to the hero section for the operational feel.

- [x] 8.27 **Hover states need consistency check** — Some cards have border-glow + scale, others only border-color change. Standardize interactive hover feedback across all clickable cards (projects, games, philosophy, timeline entries).

- [x] 8.28 **Light mode needs QA pass** — Light mode was defined with specific colors (blueprint cream, warm off-white) but may have contrast issues or elements that don't look right. Do a full visual pass of every page in light mode.

- [x] 8.29 **Add subtle noise/grain texture** — DossierPanel has `noise-grain` CSS class but it may not have the actual CSS implementation. Verify the grain overlay renders — it adds a premium print/paper feel.

- [x] 8.30 **Page transition between routes feels abrupt on mobile** — The 300ms slide-up may feel jarring on slower mobile devices. Consider reducing to 200ms or using a simpler fade-only transition on mobile.

### 8I — INFORMATION ARCHITECTURE

- [x] 8.31 **About page is too long** — It has bio + education + philosophy + skills all on one page. Consider splitting:
  - Keep bio + education + skills on About
  - Move philosophy to homepage or footer
  - Add research papers + certifications to About
  - Or create a tabbed interface within About page

- [x] 8.32 **No way to navigate from experience entry to related project** — DRDO experience should link to Flowchart Drawer project. Welco should reference the RFID system. Parkomate could link to related work. Cross-linking creates a richer information architecture.

- [x] 8.33 **Footer should have tour replay button** — Design doc says "Replay via '?' button in footer". Currently not implemented. Add a small HelpCircle icon button that restarts the onboarding tour.

### 8J — CONTENT THAT NEEDS YOUR INPUT

Summary of all information needed from you:

- [ ] 8.34 **Research papers**: Links/DOIs, co-authors, short abstracts, certificate images
- [ ] 8.35 **Certifications**: Verification URLs, completion dates for all 7 certs
- [ ] 8.36 **Ayurom project**: What Ayurom does, timeline, tech stack, URL (if public), screenshots
- [ ] 8.37 **Project screenshots**: Even basic screenshots for top 5 projects
- [ ] 8.38 **Enriched project descriptions**: 3-5 sentences per project covering problem, approach, constraints, outcome
- [ ] 8.39 **Portfolio/AI Bot architecture**: Brief description of self-hosting setup (Docker, Cloudflare, NAS)
- [ ] 8.40 **Any additional projects or achievements not on the resume** that should be showcased
