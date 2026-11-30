/**
 * Demo kit: routes every axios request to an in-memory handler.
 * Used by the 2021 reference portals' local demo mode only.
 *
 * installAxiosMock(axios, routes, { latencyMs })
 *   routes: [{ method: 'GET'|'POST'|'*', path: string | RegExp, handler(ctx) }]
 *   ctx: { method, path, query (object), body (object|string|undefined), match }
 *   handler returns the response `data`, or { __status, __data } for non-200.
 * Unmatched requests resolve 200 with [] and are logged once, so screens
 * render an empty state instead of crashing. Check the console for
 * "[demo] unmocked" lines to see what still needs data.
 */
const warned = new Set();

function toQuery(params) {
  if (!params) return {};
  if (typeof URLSearchParams !== 'undefined' && params instanceof URLSearchParams) {
    return Object.fromEntries(params.entries());
  }
  return { ...params };
}

function toBody(data) {
  if (data == null) return undefined;
  if (typeof data === 'string') {
    try { return JSON.parse(data); } catch { return data; }
  }
  return data;
}

function pathOf(url) {
  try {
    const u = new URL(url, 'http://demo.local');
    return { path: u.pathname.replace(/^\/api(?=\/)/, ''), query: Object.fromEntries(u.searchParams.entries()) };
  } catch {
    return { path: url, query: {} };
  }
}

export function installAxiosMock(axios, routes, { latencyMs = 150 } = {}) {
  const adapter = (config) => {
    const method = (config.method || 'get').toUpperCase();
    const { path, query: urlQuery } = pathOf(config.url || '');
    const query = { ...urlQuery, ...toQuery(config.params) };
    const body = toBody(config.data);

    let status = 200;
    let data = [];
    let matched = false;
    for (const r of routes) {
      if (r.method !== '*' && r.method !== method) continue;
      const match = typeof r.path === 'string'
        ? (path === r.path || path.endsWith(r.path) ? [path] : null)
        : path.match(r.path);
      if (!match) continue;
      matched = true;
      const out = r.handler({ method, path, query, body, match });
      if (out && typeof out === 'object' && '__status' in out) {
        status = out.__status;
        data = out.__data;
      } else {
        data = out;
      }
      break;
    }
    if (!matched) {
      const key = `${method} ${path}`;
      if (!warned.has(key)) {
        warned.add(key);
        console.warn(`[demo] unmocked ${key}`, query, body);
      }
    }
    const response = {
      data: JSON.parse(JSON.stringify(data ?? null)),
      status,
      statusText: status === 200 ? 'OK' : 'Error',
      headers: { 'content-type': 'application/json' },
      config,
      request: {},
    };
    return new Promise((resolve, reject) =>
      setTimeout(() => (status >= 200 && status < 300 ? resolve(response) : reject(Object.assign(new Error(`Demo ${status}`), { response, config }))), latencyMs),
    );
  };
  axios.defaults.adapter = adapter;
  return adapter;
}

/** Simple paging helper: ServiceNow-style page_index (1-based) + page_size. */
export function page(list, query, { indexKey = 'page_index', sizeKey = 'page_size' } = {}) {
  const size = Number(query[sizeKey]) || list.length || 10;
  const index = Math.max(1, Number(query[indexKey]) || 1);
  return list.slice((index - 1) * size, index * size);
}

/** Date string in the "YYYY-MM-DD HH:mm:ss" format the 2021 APIs used, offset in days from now. */
export function daysAgo(n, hour = 9) {
  const d = new Date(Date.now() - n * 86400000);
  d.setHours(hour, 15, 0, 0);
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:00`;
}

/** Neutral placeholder image (data URI) — no customer assets. */
export function placeholder(label = 'i-o', w = 480, h = 320) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'><rect width='100%' height='100%' fill='#f2f2f2'/><rect x='1' y='1' width='${w - 2}' height='${h - 2}' fill='none' stroke='#000' stroke-width='2'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Helvetica,Arial,sans-serif' font-size='${Math.round(h / 9)}' fill='#000'>${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
