const fs = require('fs');
let content = fs.readFileSync('D:\\Projects\\loiloi\\portfolio\\CHANGELOG.md', 'utf-8');
const oldSection = '## Phase 2: HERO HUD\n*Pending*\n\n## Phase 3: ABOUT - Professional Focus Graphic\n*Pending*';
const newSection = `## Phase 2: HERO HUD

### Files Changed
- \`index.html\` - Hero section restructuring
- \`assets/css/upgrade.css\` - Terminal card, HUD metrics, tech pills styles
- \`assets/js/script.js\` - Scramble text effect, HUD count-up, profileMetrics object

### What Changed

#### Glass Terminal Card
- Added terminal-style card below social links with .glass, .corner-ticks, .scanline utilities
- Typed command lines: \`whoami\` → \`md-hasib-islam\`, \`stack\` → tech stack list, \`status\` → \`available for work\`
- Blinking cursor on status line (static when reduced motion)
- macOS-style traffic light dots using --terminal-red, --terminal-yellow, --terminal-green tokens
- Fully translated via new i18n keys

#### HUD Metrics Strip
- Four metric items: Years XP, Projects, Clients, Uptime
- Count-up animation with easeOutCubic easing
- Driven by \`profileMetrics\` object at top of Phase 2 block
- **Only renders when \`confirmed: true\`** - currently hidden (TODO for owner to set real values)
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
- Uses \`scrambleChars\` alphabet (A-Z, 0-9, symbols)
- Duration: 800ms with easeOutCubic
- Skipped entirely when \`motionIsReduced()\`
- Cycle interval: 4000ms

#### i18n
- Added 19 new keys: heroTerminalTitle, heroTerminalLine1-6, heroHudYears/Projects/Clients/Uptime, heroTechPython/FastAPI/React/NextJS/Postgres/Redis/Docker/Linux
- Parity verified: 202 keys each language

### Assumptions
- Owner will set \`confirmed: true\` and real values in \`profileMetrics\` when ready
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
*Pending*`;
if (content.includes(oldSection)) {
  content = content.replace(oldSection, newSection);
  fs.writeFileSync('D:\\Projects\\loiloi\\portfolio\\CHANGELOG.md', content);
  console.log('Updated successfully');
} else {
  console.log('Old section not found');
}