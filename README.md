# Arthur Moreira · Connected Systems

Bilingual network engineering portfolio. [Mobile view](docs/mobile.webp)

![Chromium desktop capture](docs/desktop.webp)

## Development

Use Node 24 and npm ci. Run npx vite for development. Validate changes with npm run lint, npm run check, npm run build and npm test in that order. The local test runner expects Chromium at /usr/bin/chromium. For a Playwright-managed browser, run npx playwright install chromium and CI=true npm test. Screenshots go to screens/. Set SITE to the published URL to repeat the interaction tests against production.

The build uses /arthur_moreira/ as its base. In Settings → Pages select GitHub Actions. Run Portfolio from Actions on main for the initial release. Subsequent pushes run validation and deploy dist automatically.

## Maintenance

- src/data.ts holds both languages, official links, lab notes and featured projects. Verify facts against the [public profile](https://github.com/darthackerarth/darthackerarth) and linked repositories. Keep study goals distinct from practice.
- src/main.tsx contains navigation, sections and the GitHub API client. Public metadata is cached locally for one hour. The direct profile links remain available offline or when rate limited.
- src/Panels.tsx contains the simulated terminal, network diagram and geographic routes. Never execute visitor input. Routes and traffic are illustrative.
- src/style.css uses CSS and SVG animation to avoid a runtime animation dependency. Reduced motion is supported. Local fonts come from Fontsource. Technology marks are from Devicon and belong to their respective owners.
- globe.mjs generates public/earth.webp from Natural Earth via world-atlas and D3 using system Chromium. Run node globe.mjs only when changing artwork.
- test.mjs checks both languages, seven widths and selected WCAG rules. Automated checks do not guarantee full accessibility.
