# portal (2021) — local demo

Runs the original 2021 portal on your Mac with **mock data**, using the i-o design system from
`packages/design-system` and your own local copy of `@lumos/core`.

> **@lumos/core is DXC's private, UNLICENSED UI library.** It is not in this repository and must
> never be committed, published or shipped. The demo copies it from a project on your own Mac into
> `.local/` and `node_modules/` — both git-ignored. This demo is for local review only.

```bash
# once, from the repository root (installs the design system's dependencies)
npm install

cd reference/portal-2021
npm install
npm run lumos:link -- "/Volumes/Mac HD/Users/michealdempsey/repos/portal-web/node_modules/@lumos/core"
npm run demo         # http://localhost:4102/home
```

`lumos:link` keeps a copy in `.local/lumos-core` and re-installs it after every `npm install`
(postinstall), together with any packages it needs.

You are signed in as **Ana Byrne**, a fictional employee of the fictional company *Oakline*.

## How it works

| Original | Demo replacement |
|---|---|
| Private fork of Create React App | Vite 6 (`vite.config.js`) |
| Okta + Azure AD (MSAL) sign-in | `../_demo-kit/shims/` — always signed in |
| `@i-o/design-system` 0.0.6 from a private registry | `demo/design-system.js` → `packages/design-system/src` |
| Chat widget, Google Tag Manager, survey script | render nothing |
| REST API (≈55 endpoints) | `demo/mock.js` via `../_demo-kit/axios-mock.js` |

## Screens

Home · Technology (devices, refresh, return, lost/stolen, report broken) · Orders and incidents ·
Get support and knowledge search · Knowledge article.

## When something is empty

Any API call without demo data is logged once in the browser console as
`[demo] unmocked GET /path` and answered with an empty list. Add a route in `demo/mock.js`.

## Customer assets still in this folder

The vendored chat widget in `libs/`, the GT Walsheim Pro font files (a commercial typeface — needs
its own licence), the survey script in `src/components/App/ThirdPartyScript.tsx` and other images
are from the original engagement and are for your audit (see `docs/CUSTOMER_ASSETS.md`).
