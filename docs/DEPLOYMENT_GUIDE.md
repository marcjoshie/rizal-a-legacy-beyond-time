# Deployment guide

1. Push the project to the public GitHub repository.
2. Import the repository into Vercel.
3. Select framework **Vite**, build command `npm run build`, output directory `dist`, production branch `main`.
4. No environment variables are needed.
5. Verify the homepage and refresh a direct URL such as `/gallery/ideals`. `vercel.json` provides SPA fallback.

The Vercel CLI was unavailable during initial development. The actual deployment must be verified before reporting a production URL.
