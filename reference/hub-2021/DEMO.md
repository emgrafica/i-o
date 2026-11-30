# hub (2021) — local demo

Runs the original 2021 hub portal on your Mac with **mock data**. Nothing connects to a real
identity provider, API, telemetry service or customer system.

```bash
cd reference/hub-2021
npm install          # uses .npmrc legacy-peer-deps
npm run demo         # http://localhost:4101/home
```

You are signed in as **Ana Byrne**, a fictional employee of the fictional company *Oakline*.

## How it works

| Original | Demo replacement |
|---|---|
| Create React App (`react-scripts`) | Vite 6 (`vite.config.js`) — JSX in `.js`, `src/` absolute imports, SVG components |
| Okta sign-in (`@okta/*`) | `../_demo-kit/shims/okta-*` — always signed in |
| Azure AD / Graph / App Insights | no-op shims in `../_demo-kit/shims/` |
| REST API behind Azure API Management | `demo/mock.js` — every axios call is answered in the browser by `../_demo-kit/axios-mock.js` |

The original source in `src/` is unchanged apart from two scrubbed e-mail addresses. Build-time
fixes (removing `require('dotenv')`, SVG `ReactComponent` imports) are applied by the `cra-compat`
plugin in `vite.config.js`.

## Screens

Home (what's new) · Knowledge search and articles (`/knowledges/search`) · Support history and
ticket detail (`/support-history`) · My devices (`/mydevices`) · Marketplace and device request form
(`/marketplace`).

## When something is empty

Open the browser console. Any API call without demo data is logged once as
`[demo] unmocked GET /path` and answered with an empty list. Add a route for it in `demo/mock.js`.

## Customer assets still in this folder

Logos, fonts and images under `public/` and `src/assets/` come from the original engagement and are
for your audit (see `docs/CUSTOMER_ASSETS.md`). Demo data uses neutral placeholders only.
