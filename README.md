# Ahmed Fawaaz Shaik · Engineering portfolio

This static website showcases robotics, mechanical design, embedded systems, and software projects. GitHub Pages serves the committed HTML and assets at https://fawaazshaik.github.io.

## Preview locally

From the repository root, use Node.js to regenerate the pages and Python to serve them:

```sh
node build.mjs
python -m http.server 8000
```

Open http://localhost:8000. The site has no third-party runtime dependencies or build step on GitHub Pages. Commit the generated HTML and sitemap alongside any source edits.

## Update the portfolio

- Edit project descriptions, experience, skills, and contact links in `content.mjs`.
- Edit page structure and metadata in `build.mjs`, styling in `assets/site.css`, and gallery behaviour in `assets/site.js`.
- Replace `assets/resume/Ahmed_Fawaaz_Shaik_Resume.pdf` with a public-safe PDF when updating the resume.
- Run `node build.mjs` after source edits. Check the result on desktop and mobile before opening a pull request.

## Add a project

1. Choose a unique hyphenated slug and add a record to `projects` in `content.mjs`. Keep individual contributions and team outcomes distinct.
2. Add optimized WebP images to `assets/projects/<slug>/`. If available, add a web-ready H.264 MP4 named `demo.mp4` and an image to use as its poster.
3. Add the gallery filenames and descriptions to `media.mjs` under the same slug. The first image appears on the homepage card. Add the optional video title, poster, and description for a demo. If speech or meaningful sound is needed, add a WebVTT captions track in the video template.
4. Run `node build.mjs`. It generates the homepage, case-study route, project navigation, and sitemap.
5. Check the card, gallery keyboard controls, video playback, and mobile layout. Crop or redact personal details, and keep original reports, source code, and editable academic CAD files out of public site assets.

## Review and publication

Open a pull request targeting `main` for review. After approval, merge it and confirm in **Settings → Pages** that GitHub Pages publishes from `main` and the root directory.
