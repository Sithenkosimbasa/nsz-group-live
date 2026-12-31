// Floating contact dock: the three items peek at the right edge and slide out on open.
(() => {
  const dock = document.getElementById("social-dock");
  if (!dock) return;
  const items = dock.querySelectorAll(".dock-item");
  const setOpen = (open) => dock.classList.toggle("open", open);

  // First tap or click opens the dock. A tap on an open item goes to its link.
  items.forEach((item) => {
    item.addEventListener("click", (e) => {
      if (!dock.classList.contains("open")) {
        e.preventDefault();
        setOpen(true);
      }
    });
    item.addEventListener("focus", () => setOpen(true));
  });

  // Hover opens on mouse devices; leaving closes it.
  if (window.matchMedia("(hover: hover)").matches) {
    dock.addEventListener("mouseenter", () => setOpen(true));
    dock.addEventListener("mouseleave", () => setOpen(false));
  }

  document.addEventListener("click", (e) => { if (!dock.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
})();
