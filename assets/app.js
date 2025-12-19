(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");
  const year = document.getElementById("year");
  const lastUpdated = document.getElementById("lastUpdated");

  if (year) year.textContent = String(new Date().getFullYear());
  if (lastUpdated) lastUpdated.textContent = new Date().toLocaleDateString();

  const saved = localStorage.getItem("mmn_theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("mmn_theme", next);
    });
  }
})();
