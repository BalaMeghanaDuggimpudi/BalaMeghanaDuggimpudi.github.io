# Bala Meghana Duggimpudi · Portfolio

React + Vite single-page portfolio.

## Edit content
All text lives in `src/data.js` (profile links, about, pipeline, experience, projects, skills).
To add a project, add an object to the top of the `projects` array. To add GitHub, set `profile.github`.

## Run locally
    npm install
    npm run dev        # http://localhost:5173

## Deploy to GitHub Pages
1. Create a GitHub repo (name it `<username>.github.io` for the URL https://<username>.github.io).
2. Push this folder to the `main` branch.
3. In the repo: Settings → Pages → Source: **GitHub Actions**.
Every push to `main` rebuilds and deploys automatically (`.github/workflows/deploy.yml`).
