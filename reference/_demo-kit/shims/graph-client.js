// Demo shim for @microsoft/microsoft-graph-client.
const demoUser = () => { try { return JSON.parse(localStorage.getItem('CURRENT_USER')) || {}; } catch { return {}; } };
const api = () => ({ select() { return this; }, version() { return this; }, async get() { return { mail: demoUser().email, displayName: demoUser().name }; } });
export const Client = { init: () => ({ api }), initWithMiddleware: () => ({ api }) };
export default { Client };
