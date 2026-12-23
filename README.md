# iDEAS website

- `site/` is the finished website. Upload everything inside it to `public_html` on Hostinger, including the hidden `.htaccess` file.
- `build.mjs` holds the text of every page. After editing it, run `node build.mjs` to rewrite the pages in `site/`.
- `blocks.mjs` holds the logo and icon shapes. `site/motion.js` starts their animations.
- `brand/` has the logo files. The chosen logo is `3-blocks`; the other two are unused options.
- `site/style.css` controls the look. Photos are in `site/images/`.
- `content/` has the source notes on the organisation and its projects.
- `reference/live-site/` is a copy of the previous website. Do not upload it.

The site is set up for https://ideastosocialaction.org (`SITE` at the top of `build.mjs`).
To add to the home page timeline, add a line to `engagements` in `build.mjs`.

Photos that show identifiable children are left out until permission is confirmed.
