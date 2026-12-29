

(() => {
  // <-- CHANGE THIS: the CSS selector for the element you want to edit
  const selector = "p";

  // <-- CHANGE THIS: the new text you want to show
  const newText = "XMod is working :D | XMod 0.1.0 by Team132";

  function applyPatch() {
    const el = document.querySelector(selector);
    if (el && el.textContent !== newText) {
      el.textContent = newText;
    }
  }

  applyPatch();

  const observer = new MutationObserver(applyPatch);
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      applyPatch();
      observer.observe(document.body, { childList: true, subtree: true });
    });
  }
})();
