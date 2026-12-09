/* ==========================================================================
   lightbox.js — popup image viewer (used on Home and Certifications)

   HOW TO USE: add data-lightbox="groupName" to a link that points to an image.
     <a href="assets/gallery/picture1.jpg" data-lightbox="gallery">
       <img src="assets/gallery/picture1.jpg" alt="Travel destination">
     </a>
   Links with the same group name can be browsed with the arrows,
   keyboard (← → Esc) or by swiping on a phone.
   The page needs the #imgModal markup (see index.html).
   ========================================================================== */

(() => {
  const modal = document.getElementById("imgModal");
  if (!modal) return;

  const image = document.getElementById("imgModalContent");
  const counter = document.getElementById("modalIndex");
  const hint = document.getElementById("modalHint");
  const prevBtn = document.getElementById("modalLeft");
  const nextBtn = document.getElementById("modalRight");
  const closeBtn = document.getElementById("modalClose");

  let items = []; // [{ src, alt }]
  let current = 0;
  let lastFocused = null; // element to re-focus when the modal closes

  /* ---------- Show / hide ---------- */

  function render() {
    const item = items[current];
    image.src = item.src;
    image.alt = item.alt;

    const hasMany = items.length > 1;
    counter.textContent = `${current + 1} / ${items.length}`;
    counter.hidden = !hasMany;
    hint.hidden = !hasMany;
    prevBtn.hidden = !hasMany;
    nextBtn.hidden = !hasMany;
  }

  function open(list, startIndex = 0) {
    items = list;
    current = startIndex;
    lastFocused = document.activeElement;

    render();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // stop page scrolling behind
    closeBtn.focus();
  }

  function close() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  function step(direction) {
    if (items.length < 2) return;
    current = (current + direction + items.length) % items.length;

    // short fade-out, swap the picture, fade back in
    image.classList.add("is-swapping");
    setTimeout(() => {
      render();
      image.classList.remove("is-swapping");
    }, 150);
  }

  const isOpen = () => modal.classList.contains("is-open");

  /* ---------- Open from any [data-lightbox] link ---------- */

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-lightbox]");
    if (!trigger) return;

    event.preventDefault();
    const group = trigger.dataset.lightbox;
    const links = [...document.querySelectorAll(`[data-lightbox="${group}"]`)];
    const list = links.map((link) => ({
      src: link.getAttribute("href"),
      alt: link.querySelector("img")?.alt || "Image preview",
    }));
    open(list, links.indexOf(trigger));
  });

  /* ---------- Controls ---------- */

  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));
  closeBtn.addEventListener("click", close);

  // Clicking the dark background (not the picture or buttons) closes it
  modal.addEventListener("click", (event) => {
    const clickedBackground =
      event.target === modal || event.target.classList.contains("img-modal-stage");
    if (clickedBackground) close();
  });

  document.addEventListener("keydown", (event) => {
    if (!isOpen()) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });

  // Swipe left/right on touch screens
  let touchStartX = null;
  modal.addEventListener("touchstart", (e) => (touchStartX = e.touches[0].clientX), { passive: true });
  modal.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null) return;
      const distance = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(distance) > 50) step(distance < 0 ? 1 : -1);
      touchStartX = null;
    },
    { passive: true }
  );
})();
