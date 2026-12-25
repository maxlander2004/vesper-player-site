# Vesper Player — landing page

A small, static landing page for **Vesper Player**, a media player for Android
by [maxlander2004](https://github.com/maxlander2004).

It uses plain HTML, CSS and JavaScript. There is no build step and no
framework.

**Live site:** <https://maxlander2004.github.io/vesper-player-site/>
**Repository:** <https://github.com/maxlander2004/vesper-player-site>
**App repository:** <https://github.com/maxlander2004/vesper-player>

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole page: hero, app info table, about, features, requirements, install guide, illustrations, how to use, changelog, update, FAQ, footer |
| `styles.css` | Dark theme, layout, phone mockup illustration, animations, responsive breakpoints |
| `script.js` | Fade in on scroll, footer year, mobile side menu, back-to-top, live release data from GitHub |
| `favicon.svg` | Placeholder icon (amber V mark). Replace it with the real app icon when it is ready |
| `.nojekyll` | Empty file. It tells GitHub Pages to serve the files as they are |

## Run it

Any static file server works. For example:

```sh
python3 -m http.server 3000
```

Then open <http://localhost:3000>. You can also open `index.html` directly in a
browser.

To check phone width, open the browser developer tools (F12) and turn on the
device toolbar.

## Publish changes

The site is hosted with GitHub Pages from the `main` branch, root folder, of
<https://github.com/maxlander2004/vesper-player-site>.

After you change a file:

```sh
git add index.html styles.css script.js favicon.svg .nojekyll README.md
git commit -m "Describe your change"
git push origin main
```

GitHub Pages rebuilds the site in about a minute.

If you clone the repository on a new computer:

```sh
git clone https://github.com/maxlander2004/vesper-player-site.git
```

Then open **Settings → Pages** to see the Pages settings. The source is
**Deploy from a branch**, branch `main`, folder `/ (root)`.

All links on the page are relative, so the site works from a subfolder too.

## What to change before launch

- **Download links:** the page reads the latest release from the GitHub API and
  points the download buttons at `app-release.apk`. If the API is unavailable,
  it falls back to the releases page.
- **Contact:** the footer uses `hello@example.com` as a placeholder. Replace it
  with a real address, or remove the link.
- **Screenshots:** the "See it in action" section uses CSS drawings labelled as
  illustrations, not real screenshots. Replace them with real screenshots when
  you have them, and update the captions.
- **Icon:** replace `favicon.svg` with the real app icon if you want them to
  match.
- **Desktop:** Vesper Player is Android only. No desktop download button is
  shown. Add one only when a desktop build exists.
