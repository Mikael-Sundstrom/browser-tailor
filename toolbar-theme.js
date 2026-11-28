const darkScheme = matchMedia("(prefers-color-scheme: dark)");

async function syncToolbarIcon() {
  try {
    const applied = await chrome.runtime.sendMessage({
      action: "set-toolbar-color-scheme",
      dark: darkScheme.matches
    });
    if (!applied) console.error("Browser Tailor could not update the toolbar icon.");
  } catch (error) {
    console.error("Browser Tailor could not update the toolbar icon.", error);
  }
}

darkScheme.addEventListener("change", syncToolbarIcon);
syncToolbarIcon();
