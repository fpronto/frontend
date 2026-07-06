const darkModeBtn = document.getElementById("darkModeBtn");

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.setAttribute("data-bs-theme", savedTheme);
}

darkModeBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const html = document.documentElement;
  const themeIcon = document.getElementById("theme-icon");
  const isDark = html.getAttribute("data-bs-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  html.setAttribute("data-bs-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  themeIcon.classList.toggle("bi-moon-stars-fill", isDark);
  themeIcon.classList.toggle("bi-sun-fill", !isDark);
});
