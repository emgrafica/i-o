// Demo shim for @okta/okta-auth-js.
const demoUser = () => { try { return JSON.parse(localStorage.getItem('CURRENT_USER')) || {}; } catch { return {}; } };

export class OktaAuth {
  constructor() {
    this.tokenManager = { get: async () => ({ accessToken: 'demo' }), on() {}, off() {}, clear() {} };
    this.authStateManager = { getAuthState: () => ({ isAuthenticated: true }), subscribe() {}, unsubscribe() {}, updateAuthState() {} };
    this.session = { get: async () => null, exists: async () => true };
    this.token = { getUserInfo: async () => this.getUser() };
  }
  getAccessToken() { return 'demo-access-token'; }
  getIdToken() { return 'demo-id-token'; }
  async getUser() { return { email: demoUser().email, name: demoUser().name, given_name: demoUser().first_name, family_name: demoUser().last_name }; }
  async isAuthenticated() { return true; }
  async signInWithRedirect() { window.location.assign('/home'); }
  async signOut() { localStorage.clear(); sessionStorage.clear(); window.location.assign('/home'); }
  handleLoginRedirect() { window.location.assign('/home'); }
  async start() {}
  async stop() {}
  setOriginalUri() {}
  getOriginalUri() { return '/home'; }
}
export const demoOktaAuth = new OktaAuth();
export const toRelativeUrl = (url = '', base = window.location.origin) => url.replace(base, '');
export default OktaAuth;
