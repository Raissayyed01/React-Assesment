# Deploy This React Site

This project is ready to deploy as a static React + Vite app.

## Option 1: Vercel

1. Push this project to GitHub.
2. Go to Vercel and create a new project.
3. Import the GitHub repository.
4. Vercel will detect the config automatically.
5. Click `Deploy`.

Build settings used:
- Build command: `npm run build`
- Output folder: `dist`

## Option 2: Netlify

1. Push this project to GitHub.
2. Go to Netlify and create a new site from Git.
3. Import the GitHub repository.
4. Netlify will use the included `netlify.toml`.
5. Click `Deploy site`.

Build settings used:
- Build command: `npm run build`
- Publish folder: `dist`
- Environment variable: `NPM_FLAGS=--include=dev`

## Local verification before deploy

```bash
npm install
npm run build
npm run preview
```

## What URL you share

After deployment, Vercel or Netlify gives you a public HTTPS URL.
That is the link you share with other people.
