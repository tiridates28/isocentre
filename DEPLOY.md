# Putting Isocentre online

The website lives in `site/`. It is plain HTML, CSS and JavaScript, so there is no build step.
The plan: keep this folder in a GitHub repository, let Cloudflare Pages publish `site/` from it,
and point your own domain at it. After setup, publishing an update is: edit, commit, push.

## 1. GitHub (one time)

1. Create a free account at github.com.
2. Turn on the private commit email: Settings → Emails → tick **Keep my email addresses private**,
   and copy the `…@users.noreply.github.com` address shown there.
3. Create a new **public** repository named `isocentre`. Leave it empty (no README, no licence).
4. In PowerShell, in `C:\ISOCENTRE`:

   ```powershell
   git init -b main
   git config user.name "Tunca Cem Yıldırım"
   git config user.email "YOUR-ID+USERNAME@users.noreply.github.com"
   git add .
   git commit -m "First version of Isocentre"
   git remote add origin https://github.com/YOUR-USERNAME/isocentre.git
   git push -u origin main
   ```

`.gitignore` keeps the older app version, the zip files and the loose single-page files out of the repository.

## 2. Cloudflare Pages (one time)

1. Create a free account at dash.cloudflare.com.
2. **Workers & Pages → Create → Pages → Connect to Git**, and allow access to the `isocentre` repository.
3. Build settings:
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: **site**
4. **Save and Deploy**. The site appears at `https://isocentre.pages.dev` (or a similar name).

## 3. Domain (one time)

1. **Domain Registration → Register Domains**, search for a name and buy it (charged at cost).
   Cloudflare does not sell every ending; `.tr` is not available there.
2. Open the Pages project → **Custom domains → Set up a custom domain**, and enter the domain.
   DNS and HTTPS are set up automatically.
3. Then finish these site details (ask Claude, or edit by hand):
   - add `og:url`, `og:image` and a canonical link to each page (see the comment in each page's `<head>`)
   - add a `sitemap.xml` and its line in `robots.txt`
   - put the address on the Buy Me a Coffee page

## Publishing an update

1. Change the files in `site/`.
2. Open `site/sw.js` and raise `VERSION` by one (for example `iso-v10` → `iso-v11`),
   so installed copies pick up the change.
3. Commit and push:

   ```powershell
   git add .
   git commit -m "Describe the change"
   git push
   ```

Cloudflare publishes the new version within about a minute.

## Files Cloudflare reads

- `site/_headers`: response headers. Keeps `sw.js` from being cached and adds basic security headers.
- `site/404.html`: shown for any address that does not exist.
- `site/robots.txt`: lets search engines index the site.
