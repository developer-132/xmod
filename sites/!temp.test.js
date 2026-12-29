XMod.setText("h1", "New Page Title");

XMod.addAttribute("a.example-link", "target", "_blank");
XMod.addAttribute("a.example-link", "title", "Opens in new tab");

XMod.removeAttribute("button", "disabled");

XMod.addElement("main", "div", {
  id: "custom-banner",
  text: "Patched by XMod",
  attrs: {
    class: "xmod-banner",
    style: "padding: 8px 12px; margin: 8px 0; border: 1px solid #888;"
  }
});

XMod.removeElement(".unwanted-popup");
