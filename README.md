# mindful-engineer.in

Divyansh Rana's portfolio: React, Vite and Tailwind, hosted on Vercel, which
deploys the `main` branch.

```bash
npm install
npm run dev
```

## Pages

- `/` home
- `/projects/know-b4-you-sign` guided demo and technical walkthrough

## Where the text lives

Everything is in `src/content/`. Keep `experience.js` in step with the resume.

Two files are produced by the contract analyzer, never edited by hand. From its
`service/` folder:

```bash
uv run python -m evals.record_demo ../../mindful-engineer-portfolio/src/content/demo.json
cp evals/latest_result.json ../../mindful-engineer-portfolio/src/content/evals.json
```
