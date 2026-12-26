// theme switch and copy buttons; the page reads fine without either
(() => {
  const root = document.documentElement, button = document.querySelector(".theme");
  const meta = document.querySelector('meta[name="theme-color"]');
  const label = () => {
    const dark = root.dataset.theme === "dark";
    button.textContent = dark ? "Light" : "Dark";
    button.setAttribute("aria-label", "Switch to " + (dark ? "light" : "dark") + " theme");
    meta.content = dark ? "#121613" : "#fbfdfc";
  };
  button.hidden = false;
  label();
  button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (next === "dark") root.dataset.theme = "dark"; else delete root.dataset.theme;
    try { localStorage.setItem("fl-theme", next); } catch (e) {}
    label();
  });
  for (const b of document.querySelectorAll(".copy")) {
    const code = b.parentElement.querySelector("code");
    const text = b.dataset.copy || code.textContent;
    b.setAttribute("aria-label", "Copy: " + text);
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; }
      catch (e) { getSelection().selectAllChildren(code); b.textContent = "Selected"; }
      setTimeout(() => (b.textContent = "Copy"), 1600);
    });
  }
})();
