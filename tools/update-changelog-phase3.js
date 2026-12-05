const fs = require('fs');
let content = fs.readFileSync('D:\\Projects\\loiloi\\portfolio\\CHANGELOG.md', 'utf-8');
const oldSection = `## Phase 3: ABOUT - Professional Focus Graphic
*Pending*`;
const newSection = `## Phase 3: ABOUT - Professional Focus Graphic

### Files Changed
- \`index.html\` - About section radar chart replacement
- \`assets/css/upgrade.css\` - Radar chart, vertex buttons, detail cards, convergence animation styles
- \`assets/js/script.js\` - Radar polygon animation, vertex interaction, sweep line, keyboard navigation, mobile tabs

### What Changed

#### Triangular Radar Chart
- Replaced 3 plain pillar boxes with single interactive radar panel
- SVG triangular radar with 3 axes: Full-Stack Development (top), Cybersecurity & Network (bottom-right), AI & Automation (bottom-left)
- Concentric rings at 33%, 66%, 100% levels
- Animated polygon drawing from center to values on reveal (IntersectionObserver)
- Rotating sweep line (4s linear, paused when reduced motion)
- Uses equal qualitative focus radii; no unsupported proficiency scores are displayed

#### Vertex Buttons
- Three interactive vertices (icon + circular button) with \`role="button"\`, \`tabindex="0"\`, \`aria-pressed\`
- Hover/focus: scale + glow effect
- Click/tap/keyboard (Enter/Space/Arrow keys) to select
- Selection highlights vertex, emphasizes polygon edge, crossfades detail card

#### Detail Cards & Mobile Tabs
- Desktop: Three detail cards below radar, crossfade on vertex selection
- Mobile (<700px): Tab interface (\`role="tablist"\`/\`tabpanel\`) replacing vertex buttons and detail cards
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
- Full ARIA labeling (\`aria-label\`, \`aria-pressed\`, \`aria-selected\`)

#### i18n
- Added 7 new keys: radarTitle, radarAxis1/2/3, radarVertex1Desc/2Desc/3Desc
- Parity verified: 209 keys each language

### Assumptions
- Triangle shape is fixed; polygon points don't morph per vertex (color emphasis only)
- Convergence particle paths are CSS-based approximations

### Gate Results
- ✅ node --check: PASS
- ✅ i18n parity: PASS (209 keys each, all HTML refs covered)
- ✅ upgrade.css color literals: PASS (zero outside :root/[data-theme])
- ✅ Forbidden items: PASS
- ✅ ID references: PASS (all aria-controls, aria-labelledby, href# targets exist)

---

## Phase 4: SKILLS - Chart Dashboard
*Pending*`;
if (content.includes(oldSection)) {
  content = content.replace(oldSection, newSection);
  fs.writeFileSync('D:\\Projects\\loiloi\\portfolio\\CHANGELOG.md', content);
  console.log('Updated successfully');
} else {
  console.log('Old section not found');
}