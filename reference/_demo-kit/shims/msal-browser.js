// Demo shim for @azure/msal-browser (sign-in is bypassed in demo mode).
export class PublicClientApplication {
  constructor() {}
  async initialize() {}
  getAllAccounts() { return []; }
  getActiveAccount() { return null; }
  setActiveAccount() {}
  async handleRedirectPromise() { return null; }
  async loginPopup() { return null; }
  async loginRedirect() {}
  async logout() {}
  async acquireTokenSilent() { return { accessToken: 'demo' }; }
  async acquireTokenPopup() { return { accessToken: 'demo' }; }
  addEventCallback() { return null; }
  removeEventCallback() {}
}
export const InteractionRequiredAuthError = class extends Error {};
export const EventType = {};
export const InteractionType = { Popup: 'popup', Redirect: 'redirect', Silent: 'silent' };
export const InteractionStatus = { None: 'none' };
export const BrowserCacheLocation = { LocalStorage: 'localStorage', SessionStorage: 'sessionStorage' };
