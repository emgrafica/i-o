// Local demo build of the 2021 portal (replaces the private CRA fork).
// Sign-in, telemetry, chat and every API call are shimmed — see DEMO.md.
//
// @lumos/core is DXC's private, UNLICENSED UI library. It is NOT in this repo and must
// never be committed or shipped. `npm run lumos:link` installs your own local copy (see DEMO.md).
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, 'src');
const shim = (f) => path.join(here, '../_demo-kit/shims', f);

if (!existsSync(path.join(here, 'node_modules/@lumos/core/package.json'))) {
  throw new Error(
    '\n[demo] @lumos/core is not installed. Copy it from your old project (local only, never committed):\n' +
      '  npm run lumos:link -- "/Volumes/Mac HD/Users/michealdempsey/repos/portal-web/node_modules/@lumos/core"\n',
  );
}

// tsconfig baseUrl "src": imports like 'components', 'utils/env', 'i18n'.
const srcAliases = readdirSync(src, { withFileTypes: true })
  .filter((d) => d.isDirectory() || /\.(tsx?|jsx?)$/.test(d.name))
  .map((d) => d.name.replace(/\.(tsx?|jsx?)$/, ''))
  .filter((n, i, a) => a.indexOf(n) === i && !['index', 'main'].includes(n))
  .map((n) => ({ find: new RegExp(`^${n}(?=/|$)`), replacement: path.join(src, n) }));

// CRA-era code fixes applied at build time; original files untouched.
const craCompat = {
  name: 'cra-compat',
  enforce: 'pre',
  transform(code, id) {
    if (!id.startsWith(src)) return null;
    let out = code;
    if (id.endsWith('/utils/env.js')) out = out.replace(/module\.exports\s*=\s*\{/, 'export {');
    if (id.endsWith('/socketWorker.ts')) out = out.replace("const axios = require('axios');", "import axios from 'axios';");
    out = out.replace(/import\s*\{\s*ReactComponent as (\w+)\s*\}\s*from\s*(['"])([^'"]+\.svg)\2/g, 'import $1 from $2$3?react$2');
    return out === code ? null : { code: out, map: null };
  },
};

const REACT_APP = [
  'API_GRAPH_ENDPOINT', 'API_SCOPE', 'API_SUBSCRIPTION_KEY', 'AUTH_BASE_URL', 'AUTH_CLIENT_ID', 'AUTH_DEFAULT_SCOPE',
  'AUTH_ENDPOINT', 'AWS_CONTACT_FLOW_ID', 'AWS_INSTANCE_ID', 'AWS_PARTICIPANT_URL', 'AWS_START_CHAT_URL', 'BASE_API_URL',
  'BOLD_ACCOUNT_ID', 'BOLD_CHAT_BUTTON_ID', 'BOLD_INVITATION_ID', 'BOLD_WEBSITE_ID', 'BOOMI_URL', 'CLIENT_ID',
  'CLIENT_SECRET', 'CONNECT_CHAT_WIDGET_ENVIRONMENT', 'CONNECT_CHAT_WIDGET_SECRET_KEY', 'DEFAULT_REDIRECT_URI', 'FILE_UPLOADER_URL',
  'GRANT_TYPE', 'GTM_ID', 'ISSUER', 'LOGIN_FRAME_TIMEOUT', 'LOUNGE_URL', 'OCP_APIM_SUBSCRIPTION_KEY', 'OKTA_BASE_URL',
  'OKTA_CLIENTID', 'OKTA_LOGO', 'SERVICE_NOW_CHAT_URL', 'TOKEN_ENDPOINT',
];
const env = Object.fromEntries(REACT_APP.map((k) => [`REACT_APP_${k}`, 'demo']));
Object.assign(env, {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PUBLIC_URL: '',
  REACT_APP_OCP_APIM_URL: 'https://demo.invalid/api',
  REACT_APP_BOOMI_URL: 'https://demo.invalid/api',
  REACT_APP_BASE_API_URL: 'https://demo.invalid/api',
  REACT_APP_APP_NAME: 'i-o portal (2021 demo)',
  REACT_APP_ENV: 'demo',
  REACT_APP_BUILD_NUMBER: 'demo',
  REACT_APP_SHOW_WORK_IN_PROGRESS: 'true',
  REACT_APP_SHOW_WELCOME_MODAL_TIMESTAMP: '0',
  MSFT_CLIENT_SECRET: 'demo',
  LOCAL_GRAPHITI_ENDPOINT: 'https://demo.invalid/graph',
});

export default defineConfig({
  plugins: [craCompat, react({ include: /\.(js|jsx|ts|tsx)$/ })],
  define: { 'process.env': JSON.stringify(env) },
  resolve: {
    preserveSymlinks: true,
    dedupe: ['react', 'react-dom', 'react-is', 'styled-components', '@material-ui/core', '@material-ui/styles'],
    alias: [
      { find: '@i-o/design-system', replacement: path.join(here, 'demo/design-system.js') },
      { find: '@okta/okta-react', replacement: shim('okta-react.jsx') },
      { find: '@okta/okta-auth-js', replacement: shim('okta-auth-js.js') },
      { find: '@okta/okta-signin-widget/dist/css/okta-sign-in.min.css', replacement: shim('empty.css') },
      { find: '@okta/okta-signin-widget', replacement: shim('okta-signin-widget.js') },
      { find: '@azure/msal-react', replacement: shim('msal-react.jsx') },
      { find: '@azure/msal-browser', replacement: shim('msal-browser.js') },
      { find: 'azure-connect-chat-react-component-widget', replacement: shim('null-component.jsx') },
      { find: 'react-gtm-module', replacement: shim('gtm.js') },
      { find: /^\.\/ThirdPartyScript$/, replacement: shim('null-component.jsx') },
      { find: /^~(.*)$/, replacement: '$1' },
      ...srcAliases,
    ],
  },
  esbuild: { loader: 'tsx', include: /\.(tsx?|jsx?)$/, exclude: [] },
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } },
  server: { port: 4102, open: '/home', fs: { allow: [path.resolve(here, '../..')] } },
});
