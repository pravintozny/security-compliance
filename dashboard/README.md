# Security control dashboard

Static, dependency-free dashboard and report component. Open `index.html` in a browser.

- `controls-data.js` – sample control data (replace with real exports; owner: security team)
- `report.js` – report component (`summarize`, `toHtml`, `toMarkdown`, `render`); also usable from Node
- `dashboard.js`, `styles.css`, `index.html` – UI with filters, Markdown download, and print

Score = (implemented + 0.5 × partial) / applicable controls. Reviews older than 90 days are flagged stale.
