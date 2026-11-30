// Local demo build of the 2021 hub portal (replaces Create React App).
// Sign-in, telemetry and every API call are shimmed — see DEMO.md.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('./src', import.meta.url));
const shim = (f) => fileURLToPath(new URL(`../_demo-kit/shims/${f}`, import.meta.url));

// jsconfig baseUrl "src": imports like 'services/api' or 'components/Favicon/…'
const srcAliases = readdirSync(src, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => ({ find: new RegExp(`^${d.name}(?=/|$)`), replacement: `${src}/${d.name}` }));

// CRA-era code fixes applied at build time, original files untouched.
const craCompat = {
  name: 'cra-compat',
  enforce: 'pre',
  transform(code, id) {
    if (!id.includes('/src/') || !/\.(js|jsx)$/.test(id)) return null;
    let out = code
      .replace(/require\((['"])dotenv\1\)\.config\(\)\s*;?/g, '')
      .replace(/var graph = require\((['"])@microsoft\/microsoft-graph-client\1\);?/, "import * as graph from '@microsoft/microsoft-graph-client';")
      .replace(/import\s*\{\s*ReactComponent as (\w+)\s*\}\s*from\s*(['"])([^'"]+\.svg)\2/g, 'import $1 from $2$3?react$2');
    return out === code ? null : { code: out, map: null };
  },
};

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  REACT_APP_OCP_APIM_URL: 'https://demo.invalid/api',
  REACT_APP_OCP_APIM_SUBSCRIPTION_KEY: 'demo',
  REACT_APP_OKTA_BASE_URL: 'https://demo.invalid/oauth2',
  REACT_APP_OKTA_CLIENTID: 'demo',
  REACT_APP_APPINSIGHTS_INSTRUMENTATIONKEY: '',
  PUBLIC_URL: '',
};

export default defineConfig({
  plugins: [craCompat, svgr(), react({ include: /\.(js|jsx)$/ })],
  define: { 'process.env': JSON.stringify(env) },
  resolve: {
    alias: [
      { find: /^~(.*)$/, replacement: '$1' },
      { find: '@okta/okta-react', replacement: shim('okta-react.jsx') },
      { find: '@okta/okta-auth-js', replacement: shim('okta-auth-js.js') },
      { find: '@okta/okta-signin-widget/dist/css/okta-sign-in.min.css', replacement: shim('empty.css') },
      { find: '@okta/okta-signin-widget', replacement: shim('okta-signin-widget.js') },
      { find: '@microsoft/applicationinsights-react-js', replacement: shim('appinsights-react.jsx') },
      { find: '@microsoft/applicationinsights-web', replacement: shim('appinsights-web.js') },
      { find: '@microsoft/microsoft-graph-client', replacement: shim('graph-client.js') },
      { find: '@azure/msal-browser', replacement: shim('msal-browser.js') },
      ...srcAliases,
    ],
  },
  esbuild: { loader: 'jsx', include: /src\/.*\.jsx?$|demo\/.*\.jsx?$/, exclude: [] },
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } },
  css: { preprocessorOptions: { scss: { api: 'modern-compiler', quietDeps: true, silenceDeprecations: ['import', 'global-builtin', 'slash-div', 'legacy-js-api'] } } },
  server: { port: 4101, open: '/home' },
});
