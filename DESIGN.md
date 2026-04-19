# Design Document - Operational Dossier Portfolio

## 2.1 Visual Identity

### Theme: "Operational Dossier"
- **Feel**: Precise, premium, technical, composed, slightly cinematic
- **Balance**: 60% serious product interface, 25% mission-control atmosphere, 15% dossier flavor
- **NOT**: Military cosplay, hacker-terminal cliche, fake Windows clone

### Two Conceptual Layers
1. **Operations Layer** (high-level overview): Who you are, what you build, why you matter
2. **Dossier Layer** (detailed evidence): Problem solved, role, stack, constraints, outcome

## 2.2 Color System

### Dark Mode (Default)
```
Surfaces:
  bg-primary:    #0a0e14   (deep black-blue)
  bg-secondary:  #111820   (graphite)
  bg-card:       #161d27   (slate panel)
  bg-elevated:   #1c2533   (raised surface)

Accents:
  accent-primary:   #4fd1c5   (oxidized teal)
  accent-secondary: #2dd4bf   (bright teal, interactive)
  accent-signal:    #f59e0b   (amber signal)
  accent-danger:    #ef4444   (red, errors)
  accent-success:   #22c55e   (muted green, healthy states only)

Text:
  text-primary:   #e8ecf1   (off-white)
  text-secondary: #8899aa   (muted)
  text-tertiary:  #556677   (labels)

Borders:
  border-subtle:  rgba(79, 209, 197, 0.12)
  border-accent:  rgba(79, 209, 197, 0.35)
```

### Light Mode
```
Surfaces:
  bg-primary:    #f5f0e8   (blueprint cream)
  bg-secondary:  #ebe5d9   (warm off-white)
  bg-card:       #ffffff
  bg-elevated:   #faf7f2

Accents:
  accent-primary:   #0d9488   (deeper teal)
  accent-secondary: #14b8a6
  accent-signal:    #d97706   (darker amber)

Text:
  text-primary:   #1a1a2e
  text-secondary: #555566
  text-tertiary:  #888899

Borders:
  border-subtle:  rgba(13, 148, 136, 0.15)
  border-accent:  rgba(13, 148, 136, 0.4)
```

## 2.3 Typography

| Role | Font | Weights | Usage |
|------|------|---------|-------|
| Display/Headlines | Inter | 600, 700, 800 | Page titles, hero text, section headers |
| Body | Inter | 400, 500 | Paragraphs, descriptions, UI text |
| Mono/Labels | JetBrains Mono | 400, 500 | Tags, timestamps, status labels, stack chips, section codes |

### Type Scale (fluid with clamp)
```
text-xs:  clamp(0.7rem, 0.65rem + 0.25vw, 0.75rem)     // 11-12px
text-sm:  clamp(0.8rem, 0.75rem + 0.25vw, 0.875rem)    // 13-14px
text-base: clamp(0.95rem, 0.9rem + 0.25vw, 1rem)       // 15-16px
text-lg:  clamp(1.1rem, 1rem + 0.5vw, 1.25rem)         // 18-20px
text-xl:  clamp(1.3rem, 1.1rem + 1vw, 1.75rem)         // 21-28px
text-2xl: clamp(1.6rem, 1.3rem + 1.5vw, 2.5rem)        // 26-40px
text-3xl: clamp(2rem, 1.5rem + 2.5vw, 3.5rem)          // 32-56px
```

### Typography Rules
- Headlines: `letter-spacing: -0.02em` (tight)
- Mono labels: `letter-spacing: 0.08em`, uppercase, text-xs
- Body: `line-height: 1.65`

## 2.4 Component Design Language

### DossierPanel
- 1px border in `border-subtle`
- Small section label in mono uppercase at top-left corner (e.g., "MISSION BRIEF", "CASE FILE")
- Optional subtle background gradient
- Used as wrapper for all major content sections

### StatusBadge
- Small pill with dot indicator
- Colors: teal (active), amber (pending), red (inactive), green (available)
- Optional pulse animation on the dot

### TagChip
- Mono font, xs, uppercase
- Border in `border-subtle`, rounded
- Used for tech stack, categories

### SectionHeader
- Display font, bold
- Mono sub-label above (e.g., "SEC-01 //")
- Horizontal line accent extending from text

### Timeline
- Vertical line with node dots
- Alternating left/right on desktop, single-column left on mobile
- Expand/collapse with smooth height animation

### CaseFileCard
- DossierPanel with project title, short desc, tech tags
- Hover: subtle border glow + scale 1.02
- Click: opens ProjectModal with full details

### ChatWindow
- Full-height below navbar
- Message bubbles: user (right, teal accent), AI (left, card bg)
- Typing indicator with 3 pulsing dots
- Mode selector at top

## 2.5 Graphic Motifs
- Subtle grid overlays on hero/background
- Mono section codes (e.g., "SEC-01", "CASE-003")
- Status indicator dots
- Technical labels on panels
- Horizontal rule accents with teal glow

## 2.6 Animation Design

### Motion Principles
- Motion supports hierarchy, not decoration
- System-like behavior: panels sliding, data revealing, status pulsing
- No: typewriter loops, floating widgets, parallax spam, terminal spam

### Animation Catalog

| Element | Effect | Duration | Easing |
|---------|--------|----------|--------|
| Page enter | Fade in + slide up 20px | 300ms | ease-out |
| Page exit | Fade out | 150ms | ease-in |
| Section reveal | Slide up 20px + fade | 400ms | ease-out |
| Card appear | Scale 0.97 -> 1 + fade, staggered 60ms | 350ms | spring(0.5) |
| Skill bar fill | Width 0% -> target | 800ms | ease-out |
| Timeline entry | Slide from side + fade, staggered 80ms | 400ms | ease-out |
| Hero typewriter | Char-by-char opacity | 50ms/char | linear |
| Status pulse | Glow opacity 0.4 -> 1 -> 0.4 | 2000ms | ease-in-out, infinite |
| Modal open | Backdrop fade + content scale 0.95 -> 1 | 200ms | ease-out |
| Modal close | Reverse | 150ms | ease-in |
| Mobile nav | Slide from right | 250ms | ease-out |
| Chat message | Slide up 10px + fade | 200ms | ease-out |
| Hover glow | Border color intensify | 200ms | ease |

### Performance Rules
- Only animate `transform` and `opacity` (GPU composited)
- `whileInView` with `viewport={{ once: true }}` (animate once)
- Respect `prefers-reduced-motion`: set durations to 0
- Total stagger sequences < 400ms
- No `will-change` except on actively animating elements

## 2.7 Responsive Layout Design

### Mobile (<768px) - "Field Briefing Interface"
- Navbar: Logo left, hamburger right -> full-height slide-in drawer
- Hero: Vertical stack - avatar (smaller, centered) -> name/tagline -> full-width CTAs
- Status: Single column stacked cards
- Projects: Single column filterable cards
- Timeline: Single column, all entries left-aligned
- Interview: Full screen, input fixed at bottom with safe-area
- Arcade: Single column game cards
- Contact: Full-width form, icon row for links
- Padding: 16-20px horizontal
- Touch targets: 44x44px minimum

### Tablet (768-1024px)
- Hamburger nav (keep mobile nav up to 1024px)
- 2-column project grid
- Timeline can alternate
- Hero side-by-side possible

### Desktop (1024px+)
- Full horizontal nav
- 3-column project grid
- Hero: text left, avatar right
- Max-width: 1200px centered
- Generous whitespace

## 2.8 User Flows

### Recruiter Flow (10-second clarity)
1. Land on homepage -> understand role fit immediately
2. See strongest systems (Operational Status + featured projects)
3. Scan timeline
4. Open 1-2 case files
5. View resume/contact

### Engineer/Hiring Manager Flow
1. Land -> open featured project
2. Inspect architecture/constraints
3. Check deployment credibility
4. Review stack + judgment
5. Contact

### Casual/Peer Flow
1. Land -> explore freely
2. Try AI interview
3. Play arcade games
4. Find workspace easter egg
