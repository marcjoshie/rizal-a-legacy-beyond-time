# RIZAL: A Legacy Beyond Time

An interactive, frontend-only Filipino digital heritage museum about José Rizal's life, writings, ideas, service, and legacy.

## Run locally

```bash
npm install
npm run dev
```

Quality checks: `npm run lint` and `npm run build` (includes TypeScript checking). The site uses React, Vite, TypeScript, Tailwind CSS, Motion for React, React Router, and Lucide React.

## Exhibit map

Entrance; The Making of Rizal; Beyond the Islands; The Pen as a Weapon; Inside the Mind of Rizal; A Life of Service; The Final Chapter; A Legacy That Lives; References & Credits.

Historical materials are cited by bracketed reference numbers. Interpretations and contemporary reflections are labeled. Nine locally stored archival reproductions and modern site photographs have source and license metadata; provenance limits appear in their captions and in [image credits](docs/IMAGE_CREDITS.md). See also [historical references](docs/HISTORICAL_REFERENCES.md).

Interactive exhibits include an accessible artifact dialog, schematic travel sequence, manuscript study, novel comparison, intellectual tensions, timeline, and reflection prompts.

## Deployment

Import this repository into Vercel. Select Vite, use `npm run build`, and publish `dist`. The `vercel.json` rewrite supports direct gallery links. No environment variables or backend are required.
