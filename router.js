(() => {
  // Turn "www.example.com" into ["www.example.com", "example.com"]
  const host = window.location.hostname;
  const candidates = host.startsWith("www.")
    ? [host, host.slice(4)]
    : [host];

  function injectCss(filePath) {
    const url = chrome.runtime.getURL(filePath);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    (document.head || document.documentElement).appendChild(link);
  }

  function injectJs(filePath) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = chrome.runtime.getURL(filePath);
      script.onload = () => {
        script.remove();
        resolve(true);
      };
      script.onerror = () => {
        script.remove();
        resolve(false);
      };
      (document.head || document.documentElement).appendChild(script);
    });
  }

  async function tryLoadSite(baseName) {
    const cssPath = `sites/${baseName}.css`;
    const jsPath = `sites/${baseName}.js`;

    // Attach site CSS if present
    try {
      const cssRes = await fetch(chrome.runtime.getURL(cssPath));
      if (cssRes.ok) {
        injectCss(cssPath);
      }
    } catch (_) {}

    // Load XMod API first, then run the site's JS file
    try {
      const jsRes = await fetch(chrome.runtime.getURL(jsPath));
      if (jsRes.ok) {
        await injectJs("xmod-api.js");
        await injectJs(jsPath);
      }
    } catch (_) {}
  }

  for (const name of candidates) {
    tryLoadSite(name);
  }
})();
