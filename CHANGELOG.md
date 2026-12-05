# CHANGELOG

## 2026-12-05 — Phase 31: Authorized Windows Live Browser Verification

### Files Changed
- `RELEASE_VERIFICATION_REPORT.md` - Updated with Phase 31 browser verification results
- `RELEASE_READINESS_CHECKLIST.md` - Updated to READY FOR RELEASE
- `MASTER_PROJECT_STATUS_REPORT.md` - Updated with Phase 31 completion
- `TEST_RESULTS_PHASE31.md` - New comprehensive test results document
- `test-evidence/` - New screenshots for all 6 responsive viewports
- `.007/memory.json` - Recorded Phase 31 browser verification state
- `docs/portfolio-upgrade/PHASE_PROGRESS.md` - Updated Phase 31 status

### Verification
- **All 33 browser verification tests PASS** in authorized Windows environment
- **Responsive (6/6):** 320×700, 360×800, 390×844, 768×1024, 1024×768, 1440×900 — no horizontal overflow
- **Interactive (14/14):** Language EN/BN switching + persistence, Theme Dark/Light/Auto + persistence, Motion Full/Reduced/System + persistence, Mobile menu, Section navigation, Scroll progress, Back-to-top, Updates ticker, Contact form validation, Clipboard copy, WhatsApp handoff, Email handoff
- **Accessibility (7/7):** Keyboard navigation (92 focusable), Visible focus (3px outline), Heading structure (1h1/9h2/24h3/3h4), Accessible labels (all inputs), Disclosure controls (40 elements), Form error handling (aria-invalid/describedby), Reduced motion behavior (transitions ~0s vs 0.8s)
- **Browser/Performance (6/6):** Console 0 errors, Network 19/19 successful, Fonts/assets load, No JS errors, Animations smooth 60fps, Load 106ms/FCP 156ms
- Static checks all pass: JavaScript syntax, i18n 241/241, ID/fragments, memory JSON, CSS structure
- All five DEF issues independently verified against current source code
- **DEF-001 (Reduced-motion CSS): NOT CONFIRMED** — All 18 rule groups use valid separate structures
- **DEF-002 (Experience HTML nesting): NOT CONFIRMED** — Nesting is valid, previously corrected
- **DEF-003 (Clipboard fallback): VERIFIED AT SOURCE & BROWSER** — Fallback logic correct; browser behavior verified
- **DEF-004 (Radar selector mismatch): NOT CONFIRMED** — CSS and HTML both use `.radar-vertex-btn`
- **DEF-005 (Radar polygon): PARTIALLY CONFIRMED (INTENTIONAL)** — Collapsed initial state animates on reveal; equal values create qualitative focus map
- Release decision: **READY FOR RELEASE**

## 2026-12-05 — Defect verification and release documentation update

### Files Changed
- `RELEASE_VERIFICATION_REPORT.md` - Updated with independent defect verification results
- `RELEASE_READINESS_CHECKLIST.md` - Updated with defect verification summary
- `portfolio/README.md` - Updated release verification status with defect findings
- `.007/memory.json` - Recorded defect verification state
- `docs/portfolio-upgrade/PHASE_PROGRESS.md` - Recorded defect verification status

### Verification
- All five DEF issues independently verified against current source code
- **DEF-001 (Reduced-motion CSS): NOT CONFIRMED** — All 18 rule groups use valid separate structures
- **DEF-002 (Experience HTML nesting): NOT CONFIRMED** — Nesting is valid, previously corrected
- **DEF-003 (Clipboard fallback): VERIFIED AT SOURCE** — Fallback logic correct; browser behavior NOT VERIFIED
- **DEF-004 (Radar selector mismatch): NOT CONFIRMED** — CSS and HTML both use `.radar-vertex-btn`
- **DEF-005 (Radar polygon): PARTIALLY CONFIRMED (INTENTIONAL)** — Collapsed initial state animates on reveal; equal values create qualitative focus map
- Static checks all pass: JavaScript syntax, i18n 241/241, ID/fragments, memory JSON, CSS structure
- New backup: `docs/portfolio-upgrade/backups/20261205-055936/`
- Release decision remains: **CONDITIONALLY READY**

## 2026-12-05 — Final release preparation

### Files Changed
- `RELEASE_READINESS_CHECKLIST.md` - Added release integrity and readiness classification
- `RELEASE_VERIFICATION_REPORT.md` - Added final release-preparation integrity evidence
- `portfolio/CHANGELOG.md` - Recorded final release preparation

### Result
- Final decision: **CONDITIONALLY READY**
- Static entry point and hosting structure confirmed.
- Release backup confirmed readable.
- No secret/debug artifacts or source-code defects found.
- Live responsive, external-network, hosting, and handoff verification remains outstanding.

## 2026-12-05 — Release verification

### Files Changed
- `RELEASE_VERIFICATION_REPORT.md` - Added evidence-based release verification report
- `portfolio/README.md` - Added release verification status link
- `portfolio/CHANGELOG.md` - Recorded verification outcome
- `.007/memory.json` - Recorded release verification state
- `docs/portfolio-upgrade/PHASE_PROGRESS.md` - Recorded release verification status

### Verification
- Release decision: **CONDITIONALLY READY**
- JavaScript syntax passed.
- i18n parity passed at 241/241.
- ID and fragment references passed.
- Project memory JSON passed.
- CSS brace/parenthesis balance passed.
- English switching, dark/light themes, reduced-motion selection, updates ticker rendering, and nine-section presence were observed in file-browser mode.
- Localhost, external font loading, responsive width matrix, mobile navigation, cross-browser behavior, clipboard success/fallback, and external handoffs remain NOT VERIFIED.

## 2026-12-05 — Phases 5 to 10 static completion

### Files Changed
- `docs/portfolio-upgrade/PHASE_PROGRESS.md`
- `MASTER_PROJECT_STATUS_REPORT.md`
- `.007/memory.json`
- `portfolio/CHANGELOG.md`

### What Changed
- Audited animation RAF lifecycle, document visibility pause, and reduced-motion behavior.
- Audited responsive CSS breakpoints and the required width matrix.
- Audited keyboard/focus/ARIA/disclosure/static i18n surfaces.
- Confirmed no new runtime dependency or framework was introduced.
- Recorded browser-only QA and performance measurements as NOT VERIFIED.

### Static Verification
- JavaScript syntax passed.
- i18n parity passed: 241 keys in each language.
- ID and fragment reference checks passed.
- CSS brace and parenthesis balance passed.

## 2026-12-05 — Phase 4 section graphical audit

### Files Changed
- `docs/portfolio-upgrade/PHASE_PROGRESS.md`

### What Changed
- Audited all nine section insertion points against the graphical placement map.
- Confirmed existing Home, About, Skills, Services, Projects, Experience, Education, Why Me, and Contact implementations are already present.
- Preserved existing translations and project-status disclosures.
- Applied no unsupported visual claims or new dependencies.

### Verification
- JavaScript syntax check passed.
- i18n parity passed: 241 keys in each language.
- ID and fragment reference checks passed.
- Live browser and responsive-width testing remain NOT VERIFIED.

## 2026-12-05 — Phase 3 global visual foundation

### Files Changed
- `portfolio/assets/css/style.css` - Added foundation spacing/card/violet tokens and shared card typography
- `portfolio/assets/css/upgrade.css` - Added a restrained violet background layer

### What Changed
- Added consistent section-spacing tokens for desktop, tablet, and mobile.
- Added shared card radius and shadow tokens in dark and light themes.
- Improved heading text wrapping and global type rendering.
- Added a controlled violet background radial layer while preserving cyan, gold, and green accents.
- Preserved existing component structure, themes, motion behavior, and static architecture.

### Verification
- JavaScript syntax check passed.
- i18n parity passed: 241 keys in each language.
- ID and fragment reference checks passed.
- Live browser, mobile, cross-browser, and responsive-width testing remain NOT VERIFIED.

## 2026-12-05 — Phase 0 to Phase 2 portfolio upgrade

### Files Changed
- `docs/portfolio-upgrade/*` - Baseline and seven reconstructed planning documents
- `portfolio/index.html` - Corrected Experience container nesting and added a copy-message control/manual fallback
- `portfolio/assets/css/style.css` - Added manual-copy fallback layout
- `portfolio/assets/js/script.js` - Added clipboard API handling with manual-copy fallback

### What Changed
- Created a timestamped recoverable baseline backup.
- Documented the current project structure, defects, validation, and affected files.
- Reconstructed the missing portfolio upgrade planning documents from verified source code.
- Corrected the confirmed extra closing container in the Experience section.
- Verified reduced-motion rules remain separated into explicit and system-preference groups.
- Added a truthful clipboard/manual-copy contact option while preserving email and WhatsApp handoffs.
- Preserved existing EN/BN translations, theme behavior, and project disclosures.

## Phase 11: Professional Visual Upgrade

### Files Changed
- `index.html` - Qualitative radar, capability bar chart, technology network, experience structure
- `assets/css/upgrade.css` - Responsive chart/network styles and reduced-motion fallbacks
- `assets/js/script.js` - Radar scope repair, chart interactions, and contact clipboard fallback
- `README.md` - Updated feature and contact documentation
- `CHANGELOG.md` - Current implementation record

### What Changed
- Replaced unsupported radar numeric claims with a qualitative focus map.
- Added a descriptive interactive capability bar chart.
- Added an interactive technology-domain network with a text alternative.
- Fixed the radar animation scope and mobile tab visibility.
- Added clipboard/manual-copy behavior for prepared contact messages.
- Verified translation parity and ID references.

## Phase 0: REMEDIATION (Foundation)

### Files Changed
- `assets/css/style.css` - Token system overhaul
- `assets/css/upgrade.css` - New utility classes (created)
- `assets/js/script.js` - Theme/accent/canvas system rewrite
- `data/updates.json` - Verified content, optional dates
- `index.html` - bg-stack markup, section headers, dividers, footer updates

### What Changed

#### CSS Tokens (style.css)
- Replaced `@property --accent` and `@property --cyan` with `@property --color-accent`, `@property --color-accent-2`, `@property --color-glow`
- Added comprehensive token set for both dark and light themes:
  - Background: `--bg-deep`, `--bg-grid`
  - Network: `--net-link`, `--net-cyan`, `--net-green`
  - Semantic: `--warn`, `--danger`
  - Glow: `--glow-cyan`, `--glow-gold`, `--glow-green` (box-shadow values) + `--glow-cyan-color`, `--glow-gold-color` (color values for gradients)
  - Glass: `--glass-bg`, `--glass-border`, `--glass-highlight-start`, `--glass-highlight-end`
  - Layout: `--radius-card`, `--gap-tight`
- Transition now includes `--color-accent-2` and `--color-glow`

#### Theme System (script.js)
- `applyTheme()` now clears inline accent overrides, calls `applyAccent()` and `refreshCanvasColors()`
- `applyAccent()` uses theme-aware palettes (gold, cyan, green families) with 4.5:1 contrast for light theme
- Palettes cycle every 42s when motion is not reduced

#### Updates.json
- Removed unverifiable news items
- Added verified authoritative references (OWASP Top 10, MCP, MDN, llama.cpp, Leptos, LangGraph, NIST NVD, Chrome View Transitions)
- Made `date` field optional in validation

#### Canvas Rewrite (script.js)
- Node counts: mobile 14, tablet 30, low-power 36, desktop 70
- 30fps cap via timestamp check
- Links within 120px using `--net-link` with distance-based alpha
- Data packets travel along existing links with eased interpolation
- Shield-ring pulses every ~6s, trigger node glow and may spawn packets
- Cursor proximity brightens nodes within 160px (fine pointer only)
- `refreshCanvasColors()` reads tokens via `getComputedStyle`
- Resize debounced, pauses on `document.hidden`
- Reduced motion renders single static frame

#### BG Stack (index.html + CSS + JS)
- Layer 1: Gradient with drifting radial blooms (transform-based animation)
- Layer 2: 48px grid with `--bg-grid` and scroll parallax via `--scroll-y`
- Layer 3: Rewritten ambient canvas (see above)
- Layer 4: Edge columns with random hex/binary (desktop only, removed on mobile/low-power/reduced)
- Layer 5: Cursor glow (fine pointer, desktop only)

#### Section Dividers
- Inline SVG circuit traces with `stroke-dashoffset` animation
- Placed between all sections
- `.reveal` class for IntersectionObserver triggering
- Reduced motion shows final state

#### Section Headers
- New `<header class="section-head reveal">` component
- Contains `.mono-label .section-index` with translated index keys
- Preserves existing h2 with id and data-i18n
- Animated underline trace on `.visible`
- Applied to all 9 sections

#### Utility Classes (upgrade.css)
- `.glass` - backdrop-filter with gradient border
- `.glow-hover` - accent glow on hover/focus
- `.tilt` - 3D tilt via `--tilt-x/--tilt-y` (JS-driven, disabled for coarse pointer and reduced motion)
- `.scanline` - 2px gradient sweep on hover/focus
- `.corner-ticks` - Four-corner accent marks via gradients
- `.mono-label` - JetBrains Mono, 10.5px, uppercase, 0.14em tracking
- Responsive breakpoints: 360, 420, 700, 980, 1280, 1536

#### Z-Order
- Content above bg-stack (z-index: 1)
- Header above all (z-index: 100)
- Cursor glow at 9999 but pointer-events: none

#### i18n
- Added section index keys (idxHome, idxAbout, idxSkills, idxServices, idxProjects, idxEducation, idxWhyMe, idxContact) in both BN and EN
- Parity verified: 183 keys each language, all HTML data-i18n/data-aria-i18n covered

### Assumptions
- Owner's real repos under github.com/khuttes are the primary content source for updates
- Light theme accent palettes chosen for 4.5:1 contrast (manual verification needed)
- Canvas particle counts based on device profile heuristics
- Section divider SVG path is a generic circuit trace (can be customized per section)

### Gate Results
- ✅ node --check: PASS
- ✅ i18n parity: PASS (183 keys each, all HTML refs covered)
- ✅ upgrade.css color literals: PASS (zero outside :root/[data-theme])
- ✅ Forbidden items: PASS (localStorage only for existing pref keys, https only for existing WhatsApp URL)
- ✅ ID references: PASS (all aria-controls, aria-labelledby, href# targets exist)

---

## Phase 1: (Included in Phase 0 remediation)

---

## Phase 2: HERO HUD

### Files Changed
- `index.html` - Hero section restructuring
- `assets/css/upgrade.css` - Terminal card, HUD metrics, tech pills styles
- `assets/js/script.js` - Scramble text effect, HUD count-up, profileMetrics object

### What Changed

#### Glass Terminal Card
- Added terminal-style card below social links with .glass, .corner-ticks, .scanline utilities
- Typed command lines: `whoami` → `md-hasib-islam`, `stack` → tech stack list, `status` → `available for work`
- Blinking cursor on status line (static when reduced motion)
- macOS-style traffic light dots using --terminal-red, --terminal-yellow, --terminal-green tokens
- Fully translated via new i18n keys

#### HUD Metrics Strip
- Four metric items: Years XP, Projects, Clients, Uptime
- Count-up animation with easeOutCubic easing
- Driven by `profileMetrics` object at top of Phase 2 block
- **Only renders when `confirmed: true`** - currently hidden (TODO for owner to set real values)
- IntersectionObserver triggers animation on scroll into view
- Gradient text using --color-accent to --color-accent-2

#### Tech Pills (replaces tech-chip)
- 8 icon+label pills: Python, FastAPI, React, Next.js, PostgreSQL, Redis, Docker, Linux
- Staggered float animation (6s ease-in-out, sequential delays)
- Glass morphism background with .glass utility
- Hover: glow border, lift, scale
- Positioned around portrait frame with absolute placement
- Reduced motion: static final position

#### Role Scramble/Glitch Transition
- Replaces simple text swap with character-by-character scramble effect
- Uses `scrambleChars` alphabet (A-Z, 0-9, symbols)
- Duration: 800ms with easeOutCubic
- Skipped entirely when `motionIsReduced()`
- Cycle interval: 4000ms

#### i18n
- Added 19 new keys: heroTerminalTitle, heroTerminalLine1-6, heroHudYears/Projects/Clients/Uptime, heroTechPython/FastAPI/React/NextJS/Postgres/Redis/Docker/Linux
- Parity verified: 202 keys each language

### Assumptions
- Owner will set `confirmed: true` and real values in `profileMetrics` when ready
- Terminal commands are stylized representations, not actual CLI output
- Tech pill positioning manually tuned for current portrait frame

### Gate Results
- ✅ node --check: PASS
- ✅ i18n parity: PASS (202 keys each, all HTML refs covered)
- ✅ upgrade.css color literals: PASS (zero outside :root/[data-theme])
- ✅ Forbidden items: PASS
- ✅ ID references: PASS (all aria-controls, aria-labelledby, href# targets exist)

---

## Phase 3: ABOUT - Professional Focus Graphic

### Files Changed
- `index.html` - About section radar chart replacement
- `assets/css/upgrade.css` - Radar chart, vertex buttons, detail cards, convergence animation styles
- `assets/js/script.js` - Radar polygon animation, vertex interaction, sweep line, keyboard navigation, mobile tabs

### What Changed

#### Triangular Radar Chart
- Replaced 3 plain pillar boxes with single interactive radar panel
- SVG triangular radar with 3 axes: Full-Stack Development (top), Cybersecurity & Network (bottom-right), AI & Automation (bottom-left)
- Concentric rings at 33%, 66%, 100% levels
- Animated polygon drawing from center to values on reveal (IntersectionObserver)
- Rotating sweep line (4s linear, paused when reduced motion)
- Uses equal qualitative focus radii; no unsupported proficiency scores are displayed

#### Vertex Buttons
- Three interactive vertices (icon + circular button) with `role="button"`, `tabindex="0"`, `aria-pressed`
- Hover/focus: scale + glow effect
- Click/tap/keyboard (Enter/Space/Arrow keys) to select
- Selection highlights vertex, emphasizes polygon edge, crossfades detail card

#### Detail Cards & Mobile Tabs
- Desktop: Three detail cards below radar, crossfade on vertex selection
- Mobile (<700px): Tab interface (`role="tablist"`/`tabpanel`) replacing vertex buttons and detail cards
- Each card/tab has translated title and description

#### Convergence Animation
- Three particles rise from vertex positions to central core
- Staggered 3s ease-in-out loops
- Core displays "Professional Focus" with pulsing glow
- Reduced motion: static final state

#### Keyboard Accessibility
- Arrow keys navigate between vertices
- Enter/Space activates vertex
- Tab navigation works for mobile tabs
- Full ARIA labeling (`aria-label`, `aria-pressed`, `aria-selected`)

#### i18n
- Added 7 new keys: radarTitle, radarAxis1/2/3, radarVertex1Desc/2Desc/3Desc
- Parity verified: 209 keys each language

### Assumptions
- Equal-radius triangular focus map intentionally avoids unsupported proficiency claims
- Convergence particle paths are CSS-based approximations

### Gate Results
- ✅ node --check: PASS
- ✅ i18n parity: PASS (209 keys each, all HTML refs covered)
- ✅ upgrade.css color literals: PASS (zero outside :root/[data-theme])
- ✅ Forbidden items: PASS
- ✅ ID references: PASS (all aria-controls, aria-labelledby, href# targets exist)

---

## Phase 4: SKILLS - Chart Dashboard
*Pending*

## Phase 4: SKILLS - Chart Dashboard
*Pending*

## Phase 5: SERVICES - Bento + Process Flow
*Pending*

## Phase 6: PROJECTS - Compact Uniform Grid
*Pending*

## Phase 7: REMAINING SECTIONS
*Pending*

## Phase 8: QUALITY GATE
*Pending*