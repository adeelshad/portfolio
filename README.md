# Adeel Shad Portfolio

Personal portfolio website for Adeel Shad, a front-end and Android developer from Karachi, Pakistan. Built with React 18, Vite, React Router, Framer Motion, and plain CSS.

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.
3. Build for production and preview locally:
   ```bash
   npm run build
   npm run preview
   ```
4. Run the linter:
   ```bash
   npm run lint
   ```

## Edit Projects, Photo, and CVs

- **Projects**: Featured projects are edited manually in `src/data/featured.js`. Each entry supports `title`, `subtitle`, `description`, `tags`, `githubUrl`, `liveUrl`, and `accent`.
- **Photo**: Replace `public/images/adeel.webp` and `public/images/adeel.jpg` (fallback). Keep the same filenames, or update the paths in `src/data/profile.js`.
- **Open Graph image**: Replace `public/og-image.jpg` (1200x630 recommended) if you update the photo.
- **Main CV**: Replace `public/cv.pdf`. The Hero "Download CV" button downloads this file as `Adeel-Shad-CV.pdf`.
- **Android CV**: Replace `public/cv-android.pdf`. The secondary "Android CV" link downloads this file as `Adeel-Shad-Android-CV.pdf`.

## Site URL Configuration

Update `SITE_URL` in one place inside `src/config/site.js` (currently set to `https://adeelshad.com`). `vite.config.js` uses this value to populate canonical/Open Graph URLs in `index.html` and regenerate `public/robots.txt` and `public/sitemap.xml`.

## Deploy to Vercel (Step by Step)

`vercel.json` is already included with an SPA rewrite so routes like `/contact` work on direct reload.

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repository.
3. Keep the default Vite settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

### Connect a Custom Domain on Vercel

1. Open your project in the Vercel dashboard and go to **Settings > Domains**.
2. Enter your domain (for example, `adeelshad.com`) and click **Add**.
3. Follow the DNS instructions shown by Vercel at your domain registrar (typically an `A` record pointing `@` to Vercel's IP and a `CNAME` record pointing `www` to `cname.vercel-dns.com`).
4. Wait for DNS verification and SSL provisioning to complete.
5. Update `SITE_URL` in `src/config/site.js` to your live domain and redeploy so `robots.txt`, `sitemap.xml`, and Open Graph tags match your domain.

## Notes and Assumptions

- Original files in `CV/` and `img/` were left untouched and copied into `public/`.
- `Shop Flow` links to your GitHub profile (`https://github.com/adeelshad`) until a dedicated repository URL is added in `src/data/featured.js`.
- The `SITE_URL` value is set to `https://adeelshad.com` as a placeholder until you connect your domain.
