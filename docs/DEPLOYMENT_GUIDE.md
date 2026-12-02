# Deployment guide

1. Push the project to the public GitHub repository.
2. Import the repository into Vercel.
3. Select framework **Vite**, build command `npm run build`, output directory `dist`, production branch `main`.
4. No environment variables are needed.
5. Verify the homepage and refresh a direct URL such as `/gallery/ideals`. `vercel.json` provides SPA fallback.

Phase 9 deployment: Vercel device login completed. The existing project `s2201024-8566/rizal-a-legacy-beyond-time` was inspected and confirmed to use the GitHub repository `marcjoshie/rizal-a-legacy-beyond-time`, Vite, and production branch `main`. The pushed commit automatically created a Ready production deployment. The verified production URL is https://rizal-a-legacy-beyond-time.vercel.app/. All nine routes loaded; a nested gallery refreshed; the mobile menu and artifact dialog worked; and all nine published image URLs returned HTTP 200. No separate Vercel project was created.
