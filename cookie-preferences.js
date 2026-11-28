const cookiePreferences = {
  keys: ["autoAcceptCookies", "cookieConsentMode"],
  modes: ["reject", "necessary", "accept"],
  read(settings) {
    return {
      enabled: settings.autoAcceptCookies === true,
      mode: this.modes.includes(settings.cookieConsentMode) ? settings.cookieConsentMode : "accept"
    };
  }
};
