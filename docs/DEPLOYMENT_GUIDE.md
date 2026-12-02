# Deployment guide

1. Push the project to the public GitHub repository.
2. Import the repository into Vercel.
3. Select framework **Vite**, build command `npm run build`, output directory `dist`, production branch `main`.
4. No environment variables are needed.
5. Verify the homepage and refresh a direct URL such as `/gallery/ideals`. `vercel.json` provides SPA fallback.

Phase 9 check: `npx --yes vercel@latest whoami` returned **Logged out**. No `.vercel/project.json` link, `VERCEL*` environment variable, or GitHub deployment record was found. The exact next action is to authenticate with `npx vercel login` in this project directory, then link the existing Vercel project if one exists or import the existing GitHub repository. Deploy only after confirming the project link; verify the production URL and nested-route refresh before reporting it.
