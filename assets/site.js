const lightbox = document.querySelector(".lightbox");
const gallery = [...document.querySelectorAll(".gallery-link")];

if (lightbox && gallery.length && typeof lightbox.showModal === "function") {
  const photo = lightbox.querySelector("img");
  const caption = lightbox.querySelector("figcaption");
  const close = lightbox.querySelector('[data-gallery="close"]');
  let selected = 0;
  let opener;
  function show(index) {
    selected = (index + gallery.length) % gallery.length;
    const link = gallery[selected];
    photo.alt = link.querySelector("img").alt;
    photo.src = link.href;
    caption.textContent = `${selected + 1} of ${gallery.length} · ${photo.alt}`;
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
  close.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("close", () => opener?.focus());
  lightbox.addEventListener("click", (event) => {
    if (event.target !== lightbox) return;
    const bounds = lightbox.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) lightbox.close();
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(selected + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
}

