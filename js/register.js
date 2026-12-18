const toggle = document.getElementById("theme-toggle");

const toggleTheme = () => {
  const root = document.documentElement;
  const current = document.documentElement.getAttribute("data-theme") || "light";
  console.log(current);
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);

  // Можно ещё сохранить выбор
  localStorage.setItem("theme", next);
};

if (toggle) {
  toggle.addEventListener("click", () => {
    console.log(toggle);
    toggleTheme();
  });
}

// Восстановление сохранённой темы при загрузке:
const saved = localStorage.getItem("theme");
if (saved === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}
