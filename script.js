const themeToggle = document.querySelector(".theme-toggle");
const yearLabel = document.querySelector("#year");

yearLabel.textContent = new Date().getFullYear();

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.textContent = isDark ? "Switch to light mode" : "Switch to dark mode";
});
