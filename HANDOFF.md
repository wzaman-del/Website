# Handoff & Run Instructions

Local development:

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build and export (static site for GitHub Pages):

```bash
npm run export
# static files are placed in `out/`
```

Deploy to GitHub Pages (workflow included):
1. Push this repository to GitHub.
2. Ensure branch `main` or `master` exists and the `.github/workflows/deploy.yml` workflow will publish `out/` to `gh-pages`.

Importing Projects:
- Add project folders under `projects/` and link them from `pages/projects.js` or provide repo URLs and I can import them for you.

IaC Guidance:
- Examples are in `content/iac/`. Review provider blocks and documentation before running any apply commands in real environments.

UAR Guidance:
- Use `content/uar/users-template.csv` as the export source. Run `export-uar.ps1` to create a reviewer checklist.

Compliance Mapping:
- See `content/compliance/full-mapping.md` and `content/compliance/mapping.csv`. Use `evidence-template.md` for per-control evidence tracking.
