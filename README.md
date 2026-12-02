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
- Edit page structure and metadata in `build.mjs`, foundational styles in `assets/site.css`, the workstation theme in `assets/workstation.css`, and interactions in `assets/site.js`.
- Edit skill-to-project links and logo assignments in `inventory.mjs`. Space Grotesk, Devicon, and Simple Icons assets are served locally with their licenses.
- Replace `assets/resume/Ahmed_Fawaaz_Shaik_CoopResume.pdf` with a public-safe PDF when updating the resume.
- Run `node build.mjs` after source edits. Check the result on desktop and mobile before opening a pull request.

## Add a project

1. Choose a unique hyphenated slug and add a record to `projects` in `content.mjs`. Keep individual contributions and team outcomes distinct.
2. Add optimized WebP images to `assets/projects/<slug>/`. If available, add a web-ready H.264 MP4 named `demo.mp4` and an image to use as its poster.
3. Add the gallery filenames and descriptions to `media.mjs` under the same slug. The first image appears on the homepage card. Add the optional video title, poster, and description for a demo. If speech or meaningful sound is needed, add a WebVTT captions track in the video template.
4. Run `node build.mjs`. It generates the homepage, case-study route, project navigation, and sitemap.
5. Check the card, gallery keyboard controls, video playback, and mobile layout. Crop or redact personal details, and keep original reports, source code, and editable academic CAD files out of public site assets.

## CAD exports

The project galleries use screenshots and drawings from the original CAD. Open any image to zoom in and pan with a drag or the arrow keys.

For a future 3D viewer, export the resolved humanoid assembly and any individual parts you want to show as **GL Transmission Format Binary (.glb)**. In SOLIDWORKS, use **File → Save As → GL Transmission Format Binary**, or **Extended Reality (.GLB)** in versions that use that label. A single self-contained GLB per assembly or part is preferred. A **STEP AP242 (.step or .stp)** export of the fully resolved assembly is an alternative for offline tessellation to GLB. Keep geometry exports free of custom properties, hidden components, and identifying annotations. The E-Cap gallery currently has presentation images only, so a 3D E-Cap viewer would require a separate enclosure or assembly export.

## Review and publication

Open a pull request targeting `main` for review. After approval, merge it and confirm in **Settings → Pages** that GitHub Pages publishes from `main` and the root directory.
