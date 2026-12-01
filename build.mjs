import { mkdirSync, writeFileSync } from "node:fs";
import { identity, skills, experience, projects } from "./content.mjs";
import { media } from "./media.mjs";

const site = "https://fawaazshaik.github.io";
const name = identity.name;
const escape = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[ch]));
const resume = "assets/resume/Ahmed_Fawaaz_Shaik_Resume.pdf";
const links = [["work", "Projects"], ["about", "About"], ["skills", "Skills"], ["experience", "Experience"], ["education", "Education"]];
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
<meta name="theme-color" content="#08121f">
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
<div class="card-body"><span class="eyebrow">${category}</span><h3>${escape(title)}${subtitle ? ` <span>${escape(subtitle)}</span>` : ""}</h3><p>${escape(summary)}</p>${tags(tech.slice(0, 3))}<span class="card-action">View case study <span aria-hidden="true">↗</span></span></div>
</a></article>`;
}).join("");

const home = `
<main id="main" tabindex="-1">
<section class="hero wrap" aria-labelledby="home-title">
<div class="hero-copy"><p class="eyebrow"><span class="role-dot"></span> Mechatronic Systems Engineering</p>
<h1 id="home-title">Ahmed<br>Fawaaz Shaik<span>.</span></h1>
<p class="hero-intro">I design, build, and program systems that bring mechanical design, electronics, and software together.</p>
<div class="actions"><a class="button primary" href="#work">Explore projects</a><a class="button" href="${resume}" download>Download resume</a></div>
<div class="hero-meta"><span>Simon Fraser University</span><span>Surrey, BC, Canada</span></div></div>
<figure class="hero-portrait"><div class="portrait-grid"><img src="assets/profile/headshot.webp" alt="Ahmed Fawaaz Shaik" fetchpriority="high"></div>
<figcaption><span>AHMED FAWAAZ SHAIK</span><span>BASc · 2030</span></figcaption></figure>
</section>
<section id="work" class="wrap section"><div class="section-heading"><div><p class="eyebrow">Portfolio</p><h2>Engineering projects</h2></div><p>Design files, hardware, and demonstrations from my coursework and robotics projects.</p></div><div class="project-grid">${cards}</div></section>
<section id="about" class="wrap section split"><div><p class="eyebrow">About me</p><h2>From design<br>to integration.</h2></div><div class="body-copy"><p>I’m a Mechatronic Systems Engineering student at Simon Fraser University. My projects span mechanical CAD, embedded electronics, computer vision, and motion control.</p><p>I enjoy the integration work that makes a design function in practice, from fitting a circular PCB into a compact enclosure to checking how a robotic arm responds to camera input. I also teach robotics and coding, where I help students troubleshoot and refine their own builds.</p></div></section>
<section id="skills" class="wrap section"><div class="section-heading"><div><p class="eyebrow">Toolbox</p><h2>Technical skills</h2></div></div><div class="skill-grid">${skills.map(([label, items]) => `<article><h3>${escape(label)}</h3>${tags(items.split(", "))}</article>`).join("")}</div></section>
<section id="experience" class="wrap section"><div class="section-heading"><div><p class="eyebrow">Work history</p><h2>Professional experience</h2></div></div><div class="timeline">${experience.map(([org, role, date, detail]) => `<article><div><p class="eyebrow">${escape(date)}</p><h3>${escape(org)}</h3></div><div><h4>${escape(role)}</h4><p>${escape(detail)}</p></div></article>`).join("")}</div></section>
<section id="education" class="wrap section split"><div><p class="eyebrow">Education</p><h2>Simon Fraser<br>University</h2></div><div class="body-copy"><h3>Bachelor of Applied Science</h3><p>Mechatronic Systems Engineering<br>Expected graduation 2030 · Surrey, British Columbia</p></div></section>
<section id="resume" class="wrap section split"><div><p class="eyebrow">Resume</p><h2>Experience at a glance.</h2></div><div class="body-copy"><p>Download a PDF covering my technical experience, education, skills, and selected engineering projects.</p><div class="actions"><a class="button" href="${resume}">View Resume (PDF)</a><a class="button" href="${resume}" download>Download resume (PDF)</a></div></div></section>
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
<dialog class="lightbox" aria-labelledby="lightbox-caption"><div class="lightbox-tools"><button type="button" data-gallery="previous" aria-label="Previous image">Previous</button><button type="button" data-gallery="next" aria-label="Next image">Next</button><button type="button" data-gallery="close">Close</button></div><figure><img alt=""><figcaption id="lightbox-caption" aria-live="polite"></figcaption></figure></dialog>
</main>`;
  mkdirSync(directory, { recursive: true });
  writeFileSync(directory + "index.html", layout(`${heading} | ${name}`, summary, "/" + directory, root, body, `projects/${slug}/${images[0][0]}.webp`));
});

writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", ...projects.map(({ slug }) => `/projects/${slug}/`)].map((path) => `  <url><loc>${site}${path}</loc></url>`).join("\n")}\n</urlset>\n`);

