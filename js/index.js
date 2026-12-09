/* ==========================================================================
   index.js — Home page only
   - Gallery slider (arrow buttons + swipe)
   - Staggered pop-in order for the skill chips
   (Theme toggle and scroll animations are in common.js,
    the image popup is in lightbox.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initSkillChips();
  initGallerySlider();
});

/* Give each skill chip its position number so CSS can stagger the pop-in */
function initSkillChips() {
  document.querySelectorAll(".stack-chip").forEach((chip, i) => {
    chip.style.setProperty("--i", i);
  });
}

/* ---------- Gallery slider ---------- */
function initGallerySlider() {
  const GALLERY_GAP_PX = 12; // must match .outside-track gap in index.css

  const viewport = document.getElementById("galleryViewport");
  const track = document.getElementById("galleryTrack");
  const prevBtn = document.getElementById("galleryLeft");
  const nextBtn = document.getElementById("galleryRight");
  if (!viewport || !track) return;

  const items = track.querySelectorAll(".outside-item");
  let offset = 0; // how far the track is moved to the left, in pixels

  // Width of one photo + the gap = one "step"
  const stepWidth = () => (items.length ? items[0].offsetWidth + GALLERY_GAP_PX : GALLERY_GAP_PX);

  // Furthest the track can move before the last photo is fully visible
  const maxOffset = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

  function update() {
    offset = Math.min(Math.max(0, offset), maxOffset());
    track.style.transform = `translateX(-${offset}px)`;

    prevBtn.disabled = offset <= 0.5;
    nextBtn.disabled = offset >= maxOffset() - 0.5;
  }

  function move(direction) {
    offset += direction * stepWidth();
    update();
  }

  prevBtn.addEventListener("click", () => move(-1));
  nextBtn.addEventListener("click", () => move(1));

  // Swipe on phones
  let touchStartX = null;
  viewport.addEventListener("touchstart", (e) => (touchStartX = e.touches[0].clientX), { passive: true });
  viewport.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null) return;
      const distance = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
      touchStartX = null;
    },
    { passive: true }
  );

  // Recalculate when the window size changes or photos finish loading
  window.addEventListener("resize", () => requestAnimationFrame(update), { passive: true });
  items.forEach((item) => {
    const img = item.querySelector("img");
    if (img && !img.complete) img.addEventListener("load", update, { once: true });
  });

  update();
}
