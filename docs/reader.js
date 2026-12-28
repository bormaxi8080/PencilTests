const root = document.documentElement;
const preference = matchMedia("(prefers-color-scheme: dark)");
root.dataset.theme = preference.matches ? "dark" : "light";
try {
  root.dataset.theme = localStorage.getItem("theme") || root.dataset.theme;
} catch {}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("button");
  const update = () => button.setAttribute("aria-pressed", root.dataset.theme === "dark");
  button.hidden = false;
  update();
  button.onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    update();
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  };

  const headings = [...document.querySelectorAll("h2")];
  const links = document.querySelectorAll("nav li a");
  const language = document.querySelector("#language");
  function sync() {
    const section = headings.findLastIndex(h => h.getBoundingClientRect().top <= innerHeight / 3);
    links.forEach((link, i) => {
      if (i === section) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    language.hash = headings[section]?.id || "";
  }
  sync();
  addEventListener("scroll", sync, {passive:true});
});
