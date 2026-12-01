const lightbox = document.querySelector(".lightbox");
const gallery = [...document.querySelectorAll(".gallery-link")];

if (lightbox && gallery.length && typeof lightbox.showModal === "function") {
  const photo = lightbox.querySelector("img");
  const viewport = lightbox.querySelector(".inspection-viewport");
  const caption = lightbox.querySelector("figcaption");
  const close = lightbox.querySelector('[data-gallery="close"]');
  const zoomOut = lightbox.querySelector('[data-gallery="out"]');
  const zoomIn = lightbox.querySelector('[data-gallery="in"]');
  let selected = 0;
  let opener;
  let scale = 1;
  let x = 0;
  let y = 0;
  let drag;

  function renderView() {
    const limitX = Math.max(0, (photo.clientWidth * scale - viewport.clientWidth) / 2);
    const limitY = Math.max(0, (photo.clientHeight * scale - viewport.clientHeight) / 2);
    x = Math.max(-limitX, Math.min(limitX, x));
    y = Math.max(-limitY, Math.min(limitY, y));
    viewport.style.setProperty("--zoom", scale);
    viewport.style.setProperty("--pan-x", `${x}px`);
    viewport.style.setProperty("--pan-y", `${y}px`);
    viewport.toggleAttribute("data-zoomed", scale > 1);
    zoomOut.disabled = scale === 1;
    zoomIn.disabled = scale === 3;
  }

  function resetView() {
    scale = 1;
    x = 0;
    y = 0;
    renderView();
  }

  function show(index) {
    selected = (index + gallery.length) % gallery.length;
    const link = gallery[selected];
    photo.alt = link.querySelector("img").alt;
    photo.src = link.href;
    caption.textContent = `${selected + 1} of ${gallery.length} · ${photo.alt}`;
    resetView();
  }
  gallery.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      show(index);
      lightbox.showModal();
      close.focus();
    });
  });
  lightbox.querySelector('[data-gallery="previous"]').addEventListener("click", () => show(selected - 1));
  lightbox.querySelector('[data-gallery="next"]').addEventListener("click", () => show(selected + 1));
  zoomOut.addEventListener("click", () => {
    scale = Math.max(1, scale - .5);
    renderView();
    if (zoomOut.disabled) zoomIn.focus();
  });
  zoomIn.addEventListener("click", () => {
    scale = Math.min(3, scale + .5);
    renderView();
    if (zoomIn.disabled) zoomOut.focus();
  });
  lightbox.querySelector('[data-gallery="reset"]').addEventListener("click", resetView);
  viewport.addEventListener("pointerdown", (event) => {
    if (scale === 1 || event.button !== 0 || drag) return;
    viewport.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX - x, y: event.clientY - y };
  });
  viewport.addEventListener("pointermove", (event) => {
    if (event.pointerId !== drag?.id) return;
    x = event.clientX - drag.x;
    y = event.clientY - drag.y;
    renderView();
  });
  viewport.addEventListener("lostpointercapture", () => { drag = undefined; });
  window.addEventListener("resize", () => { if (lightbox.open) renderView(); });
  close.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("close", () => opener?.focus());
  lightbox.addEventListener("click", (event) => {
    if (event.target !== lightbox) return;
    const bounds = lightbox.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) lightbox.close();
  });
  lightbox.addEventListener("keydown", (event) => {
    const shifts = { ArrowLeft: [36, 0], ArrowRight: [-36, 0], ArrowUp: [0, 36], ArrowDown: [0, -36] };
    const shift = shifts[event.key];
    if (event.target === viewport && scale > 1 && shift) {
      event.preventDefault();
      x += shift[0];
      y += shift[1];
      renderView();
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(selected + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
}

const inventory = document.querySelector("[data-inventory]");
if (inventory) {
  const controls = inventory.querySelector(".inventory-controls");
  const groups = [...inventory.querySelectorAll("[data-skill-group]")];
  const filters = [...controls.querySelectorAll("button")];
  const status = inventory.querySelector("[data-skill-status]");
  controls.hidden = false;
  controls.addEventListener("click", (event) => {
    const selected = event.target.closest("button[data-filter]");
    if (!selected) return;
    const filter = selected.dataset.filter;
    for (const button of filters) button.setAttribute("aria-pressed", String(button === selected));
    for (const group of groups) group.hidden = filter !== "all" && group.dataset.skillGroup !== filter;
    inventory.toggleAttribute("data-filtered", filter !== "all");
    const count = groups.filter(group => !group.hidden).reduce((total, group) => total + group.querySelectorAll("li").length, 0);
    status.textContent = `${count} tools shown`;
  });
}

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const workbench = document.querySelector("[data-workbench]");
if (workbench) {
  const resetPointer = () => {
    workbench.style.removeProperty("--pointer-x");
    workbench.style.removeProperty("--pointer-y");
  };
  workbench.addEventListener("pointermove", (event) => {
    if (motion.matches || event.pointerType !== "mouse") return;
    const bounds = workbench.getBoundingClientRect();
    workbench.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    workbench.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  }, { passive: true });
  workbench.addEventListener("pointerleave", resetPointer);
  motion.addEventListener("change", resetPointer);
}
if ("IntersectionObserver" in window && !motion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("motion-enter");
      observer.unobserve(entry.target);
    }
  }, { threshold: .14 });
  for (const element of document.querySelectorAll("[data-reveal], .card, .timeline article")) {
    element.setAttribute("data-reveal", "");
    observer.observe(element);
  }
}
