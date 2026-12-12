# NAGARA AI — Urban Intelligence Platform

A responsive React + Vite starter for the NAGARA AI authentication experience.

## Features in this starter
- Premium dark emerald / glassmorphism sign-in and sign-up UI
- Citizen and Government Official access-mode selector
- Email and password fields with password visibility toggle
- Confirm-password check in the sign-up flow
- Google sign-in placeholder
- Responsive layout for desktop and mobile

## Run locally

```bash
npm install
npm run dev
```

## Important: authentication is not connected yet
This is the front-end starter. Before using real accounts, connect a trusted authentication provider (for example, Supabase Auth or Firebase Authentication), enable email verification and password reset, and enforce official-account approval on the server. The current buttons intentionally show setup notices rather than pretending to authenticate users.

## Deploy
Build with `npm run build`. The output is in `dist/` and can be deployed to Netlify, Vercel, or GitHub Pages (with an appropriate Vite base path if needed).
