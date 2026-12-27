# Development

[Back to the main page](../README.md)

## Manual install

1. Copy `dist/mai-ha-lunar-card.js` to `/config/www/`.
2. Settings > Dashboards > three-dot menu > **Resources** > Add `/local/mai-ha-lunar-card.js` as a **JavaScript module**.
3. Reload the browser.

## Working on the card

No dependencies and no build step. `dist/mai-ha-lunar-card.js` is the source.

- **Playground:** open `dev/index.html` in a browser. It runs the card against a fake Home Assistant, with every option, a jump to any event of the next two years, and the YAML to copy.
- **Tests:** `node --test` (Node 22 or newer). They check the sky math and draw every scene in both languages.
- **Tried in:** Home Assistant 2026.12.3 and 2026.2.3, with demo weather, the Aurora integration and the space station sensor from these docs, both fed with made-up values. Not yet with live data.

## Releasing

1. Bump `VERSION` in `dist/mai-ha-lunar-card.js` and commit.
2. `git tag v0.3.2 && git push origin main v0.3.2`, or on GitHub: **Releases > Draft a new release**.

The release workflow tests the card and attaches it. The Marketplace (HACS before Home Assistant 2026.11) shows the release as the new version.
