// Demo shim for @okta/okta-signin-widget (never shown in demo mode).
export default class OktaSignIn {
  constructor() {}
  showSignInToGetTokens() { return Promise.resolve({}); }
  renderEl() {}
  remove() {}
  on() {}
  off() {}
}
