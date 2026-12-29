// xmod-api syntax-version-0.1.1

(() => {
  const callbacks = [];
  let scheduled = false;

  function runAll() {
    scheduled = false;
    for (const fn of callbacks) {
      try {
        fn();
      } catch (err) {
        console.error("[XMod]", err);
      }
    }
  }

  function scheduleRun() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(runAll);
  }

  const XMod = {
    // Run a custom function now and whenever the page updates
    onChange(fn) {
      callbacks.push(fn);
      fn();
    },

    // Change text inside matching elements
    setText(selector, newText) {
      XMod.onChange(() => {
        document.querySelectorAll(selector).forEach((el) => {
          if (el.textContent !== newText) {
            el.textContent = newText;
          }
        });
      });
    },

    // Add or update an attribute on matching elements
    addAttribute(selector, attrName, attrValue) {
      XMod.onChange(() => {
        document.querySelectorAll(selector).forEach((el) => {
          if (el.getAttribute(attrName) !== String(attrValue)) {
            el.setAttribute(attrName, String(attrValue));
          }
        });
      });
    },

    // Remove an attribute from matching elements
    removeAttribute(selector, attrName) {
      XMod.onChange(() => {
        document.querySelectorAll(selector).forEach((el) => {
          if (el.hasAttribute(attrName)) {
            el.removeAttribute(attrName);
          }
        });
      });
    },

    // Add a new element once inside a parent container
    addElement(parentSelector, tagName, options = {}) {
      const {
        attrs = {},
        text = "",
        id = `${tagName}-${Math.random().toString(36).slice(2, 8)}`
      } = options;

      XMod.onChange(() => {
        const parent = document.querySelector(parentSelector);
        if (!parent) return;
        if (parent.querySelector(`[data-xmod-el="${id}"]`)) return;

        const el = document.createElement(tagName);
        el.setAttribute("data-xmod-el", id);

        for (const [k, v] of Object.entries(attrs)) {
          el.setAttribute(k, String(v));
        }
        if (text) {
          el.textContent = text;
        }

        parent.appendChild(el);
      });
    },

    // Remove matching elements from the page
    removeElement(selector) {
      XMod.onChange(() => {
        document.querySelectorAll(selector).forEach((el) => {
          el.remove();
        });
      });
    }
  };

  window.XMod = XMod;

  const observer = new MutationObserver(scheduleRun);
  function start() {
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
      runAll();
    } else {
      document.addEventListener("DOMContentLoaded", () => {
        observer.observe(document.body, { childList: true, subtree: true });
        runAll();
      });
    }
  }

  start();
})();
