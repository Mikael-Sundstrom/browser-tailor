import "@fluentui/web-components/button.js";
import "@fluentui/web-components/switch.js";
import "@fluentui/web-components/accordion-item.js";
import "@fluentui/web-components/accordion.js";
import { setTheme } from "@fluentui/web-components/theme/set-theme.js";
import { webDarkTheme, webLightTheme } from "@fluentui/tokens";

const dark = matchMedia("(prefers-color-scheme: dark)");
function applyTheme() {
  setTheme(dark.matches ? webDarkTheme : webLightTheme);
}
applyTheme();
dark.addEventListener("change", applyTheme);
