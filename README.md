# karthik-portfolio

React + Vite + Tailwind developer portfolio, personalized and ready to run.

## Setup
```bash
npm install
npm run dev
```

## What's already filled in
Name, role, location, GitHub, LinkedIn, education, and the 3 projects from
the details provided are already in `src/data/profile.js`. Still worth
adding when you have them:
- Real tech stacks for each project (currently generic placeholders)
- Live demo links once deployed
- `public/resume.pdf` (for the resume-download button)
- Certifications, if any
- A Web3Forms access key in `src/components/Contact.jsx` to make the
  contact form actually send (free at https://web3forms.com)

## Build
```bash
npm run build
```
Outputs static files to `dist/`.

## Deploy (60 pts each per the hackathon rubric)
Vercel, Netlify, Cloudflare Pages, GitHub Pages, Firebase Hosting, Render,
Railway, and Surge.sh all accept a static `dist/` build — see the original
scaffold notes for exact steps per platform.

## Git repo naming
Name this repo per your team's convention, e.g. `TEAMNAME-TEAMNUMBER`
(check with organizers on how they want 3 individual portfolios under one
team distinguished — e.g. suffixing "-jay", "-karthik", "-vinneel").

## Commit hygiene
Commit in small real steps as you personalize/build further — history is
monitored, so avoid one giant commit.
