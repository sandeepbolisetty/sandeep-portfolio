# Sandeep Bolisetty — Robotics & Automation Portfolio

A responsive React + Vite portfolio with a dark technical visual style, project cards, skills, research interests and contact links.

## Deploy on Render (no local coding tools required)

1. Open [Render](https://dashboard.render.com/).
2. Choose **New + → Static Site**.
3. Connect GitHub and select `sandeepbolisetty/sandeep-portfolio`.
4. Use branch `main`, leave Root Directory blank.
5. Set **Build Command** to `npm install && npm run build`.
6. Set **Publish Directory** to `dist`.
7. Click **Create Static Site**. Render will provide your public `onrender.com` URL.

The repository also includes `render.yaml` for Render Blueprint configuration. Once a site is linked to the repository, pushes to the selected branch can trigger automatic deploys.

## Before sharing publicly

- In `src/App.jsx`, replace `YOUR_EMAIL@example.com` with the email address you want public.
- Confirm the LinkedIn URL and each project link. Several cards intentionally link to your GitHub profile until you add dedicated project repositories.
- Add your own photo at `public/profile.jpg` if you want to replace the illustrated placeholder.
- Add your CV at `public/resume.pdf` if you want the résumé link to work.
- Review project descriptions and skill lists to ensure they accurately reflect your experience.

## Run or build locally (optional)

Requires Node.js. Run `npm install`, then `npm run dev` to preview during development. Run `npm run build` to generate the production site in `dist/`.

## Stack

- React 18
- Vite 6
- lucide-react icons
- Responsive CSS

This is a static frontend. The contact link opens the visitor's email application; it is not a backend contact form.
