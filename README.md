# HASIB — Personal Portfolio

A responsive, bilingual static portfolio for Md. Hasib Islam.

## Features

- Bangla/English content with a remembered language preference.
- Automatic, dark, and light themes; automatic follows the operating system.
- System, full, and reduced motion modes.
- Capability-aware Canvas particles and network lines, paused when the tab is hidden.
- Independent native expanders for biography, skills, services, projects, education, experience, and value cards.
- Interactive qualitative radar, capability bar chart, and technology-network visualizations.
- Responsive layouts, keyboard-visible focus, reduced-motion support, scroll progress, and mobile navigation.
- Verified GitHub links are shown for public repositories; local concepts are not presented as public products.
- Contact validation with a clipboard/manual-copy fallback. No message is sent without a configured service.

## Run locally

Open `index.html` directly, or serve the folder:

```powershell
cd portfolio
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Structure

- `index.html` — semantic page structure and metadata
- `assets/css/style.css` — design system, adaptive effects, and responsive layouts
- `assets/js/script.js` — language/theme/motion controls, canvas, navigation, expanders, and form behavior
- `assets/images/profile/hasib-profile.jpg` — profile portrait
- `assets/images/logos/` — SVG logo and favicon, touch icon, and PNG social/contact logos
- `assets/images/social/hasib-social-preview.jpg` — 1200×630 profile social-preview image
- `robots.txt` and `sitemap.xml` — search engine configuration

The CSS project illustrations are decorative and are not represented as screenshots.

## Contact form limitation

The form does not claim to deliver messages because no backend or recipient email address is configured. It validates fields and provides email and WhatsApp handoffs. It also attempts to copy the prepared message to the clipboard; when Clipboard API access is unavailable, it reveals a read-only textarea for manual copying.

## Release verification

Current release status is documented in `../RELEASE_VERIFICATION_REPORT.md`. **Defect verification completed 2026-12-05:** All five previously reported defects (DEF-001 through DEF-005) were independently verified against current source. DEF-001, DEF-002, and DEF-004 were NOT CONFIRMED (code is valid). DEF-003 was VERIFIED at source level. DEF-005 was PARTIALLY CONFIRMED as intentional design (collapsed polygon animates on reveal). Static checks all pass. Live responsive and external-browser checks remain limited by the sandbox network policy and should be completed in an authorized browser environment before deployment. **Decision: CONDITIONALLY READY**

## Deployment

The folder can be deployed directly to GitHub Pages or another static host. The canonical URL, Open Graph metadata, structured data, and sitemap use `https://hasib.live`. Verify domain and deployment settings before publishing.

The public project cards link to `Global-Airdrop-Hunter`, `AI-SOC-Analyst-Copilot`, `AI-Powered-Phishing-Detection`, and `Local-Voice-Controlled-Assistant`. AirdropRadar, Core Agent System 007, Skills-Kids, and FRIDAY AI remain labelled as development/local/concept entries where no matching public repository was verified.