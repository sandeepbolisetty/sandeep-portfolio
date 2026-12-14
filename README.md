# Sandeep Bolisetty — Robotics & Automation Portfolio

Responsive React + Vite portfolio designed for Render Static Site hosting.

## Requirements
- Node.js 20.19+ or 22.12+
- Git
- GitHub and Render accounts

## Run locally
```bash
npm install
npm run dev
```
Open the local URL Vite prints, usually http://localhost:5173.

## Build check
```bash
npm run build
npm run preview
```
The production output is in `dist/`.

## Personalize before publishing
1. In `src/App.jsx`, replace `YOUR_EMAIL@example.com` with the email address you want public.
2. Confirm your GitHub and LinkedIn URLs.
3. Check project details and repository links; update anything that does not match your actual work.
4. Add your photo as `public/profile.jpg`. In `src/App.jsx`, replace the `<div className="profile-placeholder"> ... </div>` block with:
   ```jsx
   <img className="profile-photo" src="/profile.jpg" alt="Sandeep Bolisetty" />
   ```
   Add this CSS: `.profile-photo{width:100%;height:100%;object-fit:cover}`.
5. Add your CV as `public/resume.pdf`; the résumé link already points to `/resume.pdf`.

## GitHub setup
Create a repository named `sandeep-portfolio`, then run these commands from this folder:
```bash
git init
git add .
git commit -m "Build personal portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/sandeep-portfolio.git
git push -u origin main
```
Replace `YOUR_GITHUB_USERNAME`. If needed, set Git identity with `git config --global user.name "Sandeep Bolisetty"` and `git config --global user.email "YOUR_GITHUB_EMAIL"`.

## Deploy on Render
1. Sign in at https://render.com/.
2. Select **New +** → **Static Site**.
3. Connect GitHub and choose `sandeep-portfolio`.
4. Branch: `main`.
5. Root Directory: leave blank.
6. Build Command: `npm install && npm run build`.
7. Publish Directory: `dist`.
8. Choose the Free option if available and click **Create Static Site**.
9. When deployment succeeds, open the `onrender.com` URL Render provides.

Render can automatically redeploy after you push commits to the connected branch.

## Update the live website
```bash
git add .
git commit -m "Update portfolio content"
git push
```

## Notes
- This is a static frontend. The contact links open the visitor's email app; no backend contact form is included.
- Verify all project URLs before sharing publicly.
- Do not publish private personal details.
