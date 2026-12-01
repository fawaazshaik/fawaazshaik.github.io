import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { identity, skills, experience, projects } from "./content.mjs";
import { media } from "./media.mjs";
import { logos, skillProjects } from "./inventory.mjs";

const site = "https://fawaazshaik.github.io";
const name = identity.name;
const escape = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[ch]));
const resume = "assets/resume/Ahmed_Fawaaz_Shaik_Resume.pdf";
const links = [["work", "Projects"], ["skills", "Toolkit"], ["experience", "Experience"], ["about", "About"]];
const tags = (items) => `<ul class="tags" aria-label="Technologies">${items.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`;
const picture = (root, slug, [file, description], options = "") =>
  `<img src="${root}assets/projects/${slug}/${file}.webp" alt="${escape(description)}" ${options}>`;

function layout(title, description, url, root, body, socialImage) {
  return `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="theme-color" content="#06101f">
<link rel="canonical" href="${site}${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${name}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${site}${url}">
<meta property="og:image" content="${site}/assets/${socialImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}assets/site.css">
<link rel="stylesheet" href="${root}assets/workstation.css">
<script src="${root}assets/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap header-inner">
<a class="brand" href="${root || "./"}" aria-label="${name}, home"><span class="mark" aria-hidden="true">AF<span>S</span></span><span>Fawaaz Shaik</span></a>
<nav aria-label="Main navigation"><ul>${links.map(([id, label]) => `<li><a href="${root}#${id}">${label}</a></li>`).join("")}<li><a href="${root}#resume">Resume</a></li></ul></nav>
<a class="button small" href="${root}#contact">Contact</a>
</div></header>
${body}
<footer class="wrap footer"><span>${name} <span class="divider">/</span> Engineering portfolio</span><a href="#main">Back to top</a></footer>
</body>
</html>`;
}

const cards = projects.map((project, index) => {
  const { slug, title, subtitle, category, summary, tech } = project;
  return `<article class="card ${index === 0 ? "featured" : ""}">
<a class="card-link" href="projects/${slug}/">
<div class="card-image">${picture("", slug, media[slug].images[0], 'loading="lazy" decoding="async"')}</div>
<div class="card-body"><span class="eyebrow">${category}</span><h3>${escape(title)}${subtitle ? ` <span>${escape(subtitle)}</span>` : ""}</h3><p>${escape(summary)}</p>${tags(tech.slice(0, 3))}<span class="card-action">View case study</span></div>
</a></article>`;
}).join("");

const inventory = skills.map(([category, items], index) => `<section class="skill-group" data-skill-group="${index}">
<h3>${escape(category)}</h3><ul class="inventory-grid">${items.split(", ").map((skill) => {
  const logo = logos[skill];
  const badge = logo && existsSync(`assets/icons/${logo}.svg`)
    ? `<img src="assets/icons/${logo}.svg" alt="" width="29" height="29" loading="lazy">`
    : `<span class="skill-glyph" aria-hidden="true">${escape(skill.split(/[ -]+/).map(word => word[0]).join("").slice(0, 3).toUpperCase())}</span>`;
  const slug = skillProjects[skill];
  return `<li>${slug ? `<a href="projects/${slug}/" title="See ${escape(skill)} in a project">${badge}<span>${escape(skill)}</span></a>` : `<span>${badge}<span>${escape(skill)}</span></span>`}</li>`;
}).join("")}</ul></section>`).join("");

const home = `
<main id="main" tabindex="-1">
<section class="hero wrap" aria-labelledby="home-title" data-workbench>
<div class="workbench-grid" aria-hidden="true"></div>
<div class="hero-copy"><p class="eyebrow">Mechatronic Systems Engineering</p>
<h1 id="home-title"><span>Ahmed</span> <span>Fawaaz</span> <span>Shaik<span class="hero-period">.</span></span></h1>
<p class="hero-intro">I build systems that move, sense, and respond. My work spans robotics, mechanical design, and embedded electronics.</p>
<div class="actions"><a class="button primary" href="#work">Explore projects</a><a class="button" href="${resume}" download>Download resume</a></div>
<div class="hero-meta"><span>Simon Fraser University</span><span>Surrey, BC, Canada</span></div></div>
<figure class="workbench-photo">
<div class="workbench-frame"><img src="assets/projects/object-detection-arm/masterpi.webp" alt="My MasterPi robot with its camera, gripper, and orange arm" width="698" height="584" fetchpriority="high"><span class="workbench-target" aria-hidden="true"></span></div>
<figcaption><span>MasterPi robotic arm</span><a href="projects/object-detection-arm/">Inspect the project</a></figcaption>
</figure>
</section>
<section id="work" class="wrap section"><div class="section-heading" data-reveal><div><p class="eyebrow">Selected work</p><h2>Engineering projects</h2></div><p>Six projects across robotics, embedded systems, mechanical design, and software.</p></div><div class="project-grid">${cards}</div></section>
<section id="skills" class="wrap section" data-reveal><div class="section-heading"><div><p class="eyebrow">Technical skills</p><h2>My toolkit</h2></div><p>Tested in coursework, builds, and the robotics classroom. Linked tools take you to a project that uses them.</p></div>
<div class="inventory" data-inventory><div class="inventory-controls" role="group" aria-label="Filter technical skills" hidden><button type="button" data-filter="all" aria-pressed="true">All tools</button>${skills.map(([category], index) => `<button type="button" data-filter="${index}" aria-pressed="false">${escape(category)}</button>`).join("")}</div>
<div class="inventory-groups">${inventory}</div><p class="sr-only" role="status" data-skill-status></p></div></section>
<section id="experience" class="wrap section"><div class="section-heading"><div><p class="eyebrow">Work history</p><h2>Professional experience</h2></div></div><div class="timeline">${experience.map(([org, role, date, detail]) => `<article><div><p class="eyebrow">${escape(date)}</p><h3>${escape(org)}</h3></div><div><h4>${escape(role)}</h4><p>${escape(detail)}</p></div></article>`).join("")}</div></section>
<section id="about" class="wrap section about" data-reveal><figure><img src="assets/profile/headshot.webp" alt="Ahmed Fawaaz Shaik" width="288" height="288" loading="lazy"></figure><div class="body-copy"><p class="eyebrow">About me</p><h2>Hi, I’m Fawaaz.</h2><p>I’m studying Mechatronic Systems Engineering at Simon Fraser University. The part of a build I like most is the first time the hardware and software work together, whether that’s a camera guiding a gripper or a PCB fitting into the enclosure I designed.</p><p>Teaching robotics has made me a better troubleshooter. Working through a noisy sensor or a misbehaving motor with a student forces me to explain what I’m testing, what I expect, and what I’d try next.</p></div></section>
<section id="education" class="wrap section split"><div><p class="eyebrow">Education</p><h2>Simon Fraser<br>University</h2></div><div class="body-copy"><h3>Bachelor of Applied Science</h3><p>Mechatronic Systems Engineering<br>Expected graduation 2030 · Surrey, British Columbia</p></div></section>
<section id="resume" class="wrap section split" data-reveal><div><p class="eyebrow">Resume</p><h2>Experience at a glance.</h2></div><div class="body-copy"><p>Download a PDF covering my technical experience, education, skills, and selected engineering projects.</p><div class="actions"><a class="button primary" href="${resume}">View Resume (PDF)</a><a class="button" href="${resume}" download>Download resume (PDF)</a></div></div></section>
<section id="contact" class="wrap section contact"><p class="eyebrow">Contact</p><h2>Let’s connect.</h2><p>For engineering co-op opportunities and project conversations.</p><div class="actions"><a class="button primary" href="mailto:${identity.email}">${identity.email}</a><a class="button" href="${identity.linkedin}">LinkedIn</a><a class="button" href="${identity.github}">GitHub</a></div></section>
</main>`;

writeFileSync("index.html", layout(`${name} | Engineering Portfolio`, "Engineering portfolio of Ahmed Fawaaz Shaik, an SFU mechatronics student working across robotics, CAD, embedded electronics, and software.", "/", "", home, "projects/e-cap/exploded.webp"));

const sections = [
  ["objective", "Engineering objective"], ["challenges", "Technical challenges"],
  ["contribution", "My individual contributions"], ["process", "Design and development"],
  ["results", "Documented results"], ["lessons", "Lessons learned"]
];

projects.forEach((project, index) => {
  const { slug, title, subtitle, category, date, summary, tech } = project;
  const { images, video } = media[slug];
  const root = "../../";
  const directory = `projects/${slug}/`;
  const path = `${root}assets/projects/${slug}/`;
const heading = subtitle ? `${title} · ${subtitle}` : title;
  const next = projects[(index + 1) % projects.length];
  const body = `
<main id="main" tabindex="-1">
<div class="wrap project-intro">
<a class="back-link" href="../../#work">All projects</a>
<p class="eyebrow">${category} <span class="divider">/</span> ${date}</p>
<h1>${escape(heading)}</h1><p class="lede">${escape(summary)}</p>${tags(tech)}
<div class="case-actions"><a class="button small" href="#media-heading">Inspect project images</a>${video ? '<a class="button small" href="#demo-heading">Watch demonstration</a>' : ""}</div>
</div>
<div class="wrap project-layout">
<div class="case-copy">
${sections.map(([key, label]) => `<section id="${key}"><h2>${label}</h2><p>${escape(project[key])}</p></section>`).join("")}
</div>
<aside class="case-media" aria-labelledby="media-heading">
<h2 id="media-heading">Project gallery</h2>
<div class="gallery">${images.map((entry, index) => {
  const [file, description] = entry;
  return `<figure><a class="gallery-link" href="${path}${file}.webp" aria-label="Enlarge image. ${escape(description)}">${picture(root, slug, entry, index === 0 ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"')}</a><figcaption>${escape(description)}</figcaption></figure>`;
}).join("")}</div>
${video ? `<section class="demo" aria-labelledby="demo-heading"><h2 id="demo-heading">${escape(video.title)}</h2><video controls playsinline preload="none" poster="${path}${video.poster}.webp" aria-label="${escape(video.title)}"><source src="${path}demo.mp4" type="video/mp4"><a href="${path}demo.mp4">Open video</a></video><p>${escape(video.description)}</p></section>` : ""}
</aside>
</div>
<div class="wrap project-next"><a class="back-link" href="../../#work">All projects</a><a href="../${next.slug}/"><span class="eyebrow">Next case study</span><strong>${escape(next.title)}</strong></a></div>
<dialog class="lightbox" aria-labelledby="lightbox-caption"><div class="lightbox-tools"><div><button type="button" data-gallery="previous" aria-label="Previous image">Previous</button><button type="button" data-gallery="next" aria-label="Next image">Next</button></div><div><button type="button" data-gallery="out" aria-label="Zoom out">−</button><button type="button" data-gallery="in" aria-label="Zoom in">+</button><button type="button" data-gallery="reset">Reset view</button></div><button type="button" data-gallery="close">Close</button></div><figure><div class="inspection-viewport" tabindex="0" aria-label="Image inspection area" aria-describedby="lightbox-help"><img alt="" draggable="false"></div><figcaption id="lightbox-caption" aria-live="polite"></figcaption></figure><p id="lightbox-help" class="lightbox-hint">Zoom in for detail. Drag the image or use the arrow keys in the image area to pan.</p></dialog>
</main>`;
  mkdirSync(directory, { recursive: true });
  writeFileSync(directory + "index.html", layout(`${heading} | ${name}`, summary, "/" + directory, root, body, `projects/${slug}/${images[0][0]}.webp`));
});

writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", ...projects.map(({ slug }) => `/projects/${slug}/`)].map((path) => `  <url><loc>${site}${path}</loc></url>`).join("\n")}\n</urlset>\n`);
