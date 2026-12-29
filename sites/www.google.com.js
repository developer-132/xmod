// removes ai sidebar and button XD
XMod.removeElement(".plR5qb");
XMod.removeElement(".qEn1od tPsnEe");
XMod.removeElement(".g55egf Z849od");
XMod.removeElement(".X1pLC O1wTmf");

// change plchldr for search bar
XMod.addAttribute("textarea", "placeholder", "Search Google...");

// bg
document.body.style.background = "linear-gradient(150deg, #d2e3fc 0%, #fad2cf 35%, #feefc3 70%, #ceead6 100%)";
document.body.style.backgroundAttachment = "fixed";
document.body.style.minHeight = "100vh";

const style = document.createElement('style');
style.textContent = `
  /* Force Google's core surface color variables to transparent white */
  :root, body, html {
    --xhUGwc: rgba(255, 255, 255, 0.35) !important;
    --m3c6: rgba(255, 255, 255, 0.4) !important;
    --m3c7: rgba(255, 255, 255, 0.5) !important;
    --aYn2S: rgba(255, 255, 255, 0.35) !important;
  }

  /* Search results sticky header, navigation tabs, and main wrappers */
  #searchform, .sfbg, .minidiv .sfbg, #appbar, #hdtb, .gke0pe, #rcnt, #center_col, #rhs {
    background: transparent !important;
  }

  /* Frosted glass look for search bar, dropdowns, and cards */
  .RNNXgb, .aajZCb, .UUbT9, .OBMEnb, .g, .MjjYud, .hlcw0c {
    background: rgba(255, 255, 255, 0.45) !important;
    backdrop-filter: blur(10px) !important;
    border-radius: 12px !important;
  }

  /* AI Overview boxes & People Also Ask accordions (removes weird solid shading) */
  [data-attrid="AIOverview"], .YzCcne, .wDYxhc, .cUnQKe, .related-question-pair, .K7Ltle {
    background: rgba(255, 255, 255, 0.4) !important;
    backdrop-filter: blur(10px) !important;
    border: 1px solid rgba(255, 255, 255, 0.6) !important;
    border-radius: 16px !important;
  }

  /* Sidebars, Knowledge Panels, and App Drawers */
  #rhs .kp-wholepage, .I6TXqe, .liYKde, [role="dialog"], [role="menu"] {
    background: rgba(255, 255, 255, 0.5) !important;
    backdrop-filter: blur(12px) !important;
    border: 1px solid rgba(255, 255, 255, 0.6) !important;
  }

  /* Homepage & Search Results Footers */
  .c93Gbe, .o3j99, .KxwPGc, #fbar, .fbar, .f6F9Be, .b2hzT {
    background: rgba(255, 255, 255, 0.35) !important;
    backdrop-filter: blur(8px) !important;
    border-top: 1px solid rgba(255, 255, 255, 0.5) !important;
  }
`;
document.head.appendChild(style);
