# nihatalim.com.tr

Personal site. Static HTML with no dependencies, served by nginx.

- `site/projeler.mjs`: project content. Each entry becomes a page at `/<slug>` and a card on the home page.
- `site/build.mjs`: home page, experience and the page template.
- `public/`: the published files. Edit `style.css` and `images/` by hand; the HTML is generated.

After changing content, regenerate the HTML and commit it too:

    node site/build.mjs

To publish on shared hosting, upload the contents of `public/` (including `.htaccess`) to `public_html`.
