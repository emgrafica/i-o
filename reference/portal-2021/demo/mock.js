// Local demo data for the 2021 portal. Fictional "Oakline" organisation.
// Nothing here comes from a customer system.
import { daysAgo, page, placeholder } from '../../_demo-kit/axios-mock.js';

export const DEMO_USER = {
  uid: 'demo-user-0001',
  name: 'Ana Byrne',
  user_name: 'ana.byrne',
  phone: '+353 1 555 0142',
  first_name: 'Ana',
  last_name: 'Byrne',
  employee_number: 'OAK-1042',
  vip: false,
  photo: null,
  mobile_phone: '+353 1 555 0142',
  time_zone: 'Europe/Dublin',
  timeZone: 'Europe/Dublin',
  avatar_name: 'AB',
  city: 'Dublin',
  state: 'Leinster',
  country: 'IE',
  department: 'Finance',
  manager_email: 'cian.walsh@oakline.example',
  preferred_language: 'en',
  manager_name: 'Cian Walsh',
  location: 'Oakline Dublin — Grand Canal',
  locationId: 'loc-dub-01',
  email: 'ana.byrne@oakline.example',
  address: '1 Grand Canal Square, Dublin 2',
};

export const SETTINGS = {
  PORTAL_NAME: 'i-o portal',
  BROWSER_NAME: 'i-o portal · 2021 demo',
  MAIN_LOGO: placeholder('i-o', 120, 40),
  PASSWORD_REMINDER_DAYS: '14',
  PASSWORD_EXPIRED_DAYS: '90',
  SUPPORT_DESK_PHONE_NUMBER: '+353 1 555 0100',
  OFFENSIVE_WORD: 'badword,worseword',
};

const CONFIG = {
  KB_PC_REFRESH: 'KB0001003',
  KB_PC_RETURN: 'KB0001009',
  KB_PC_STOLEN: 'KB0001008',
};

const article = (n, title, body, category, days, type = 'article') => ({
  uid: `kb-${n}`,
  kbNumber: `KB000${n}`,
  number: `KB000${n}`,
  kbName: title,
  title,
  short_description: title,
  kbContent: body,
  description: body.replace(/<[^>]+>/g, ''),
  text: body,
  category,
  knowledge_base: 'IT',
  type,
  image: placeholder(category),
  kbRating: 4,
  rating: 4,
  viewCount: 100 + n,
  sys_view_count: 100 + n,
  lastUpdated: daysAgo(days),
  updatedDate: daysAgo(days),
  publishedDate: daysAgo(days + 2),
});

export const ARTICLES = [
  article(1001, 'Connect to the office Wi-Fi', '<p>Choose <b>Oakline-Staff</b> and sign in with your work account.</p>', 'Network', 3),
  article(1002, 'Set up multi-factor authentication', '<p>Install the authenticator app and scan the QR code at sign-in.</p>', 'Security', 5),
  article(1003, 'Refresh your laptop', '<p>When your device is eligible you will see a refresh card on the home page.</p>', 'Devices', 8),
  article(1004, 'Reset your password', '<p>Use self-service reset. Passwords expire every 90 days.</p>', 'Accounts', 12),
  article(1005, 'Book a desk', '<p>Desks can be booked two weeks ahead.</p>', 'Workplace', 20),
  article(1006, 'Printing with Follow-Me', '<p>Release your job at any printer with your badge.</p>', 'How-to', 25),
  article(1007, 'Working from home checklist', '<p>VPN, headset, second screen.</p>', 'Workplace', 30),
  article(1008, 'Report a lost or stolen device', '<p>Call the service desk straight away.</p>', 'Security', 40),
  article(1009, 'Return a device', '<p>Book a courier collection from the device page.</p>', 'Devices', 45),
];

export const ANNOUNCEMENTS = [
  { ...article(2001, 'Planned maintenance Saturday 08:00–10:00', '<p>Email and the portal may be unavailable.</p>', 'Outage', 1, 'outage'), type: 'outage' },
  { ...article(2002, 'Multi-factor sign-in now required', '<p>Set it up before Friday.</p>', 'Security', 2, 'announcement'), type: 'announcement' },
];

const asset = (i, model, maker, os, stage, extra = {}) => ({
  uid: `asset-${i}`,
  display_name: `OAK-${4200 + i} - ${model}`,
  asset_tag: `OAK-${4200 + i}`,
  serial_number: `OAK${100000 + i}`,
  model,
  manufacturer: maker,
  model_category: 'Computer',
  model_number: `M${i}0`,
  model_picture: placeholder(model),
  image: placeholder(model),
  state: 'In use',
  status: 'In use',
  os,
  last_active: daysAgo(i, 8),
  assigned_date: daysAgo(400 + i * 60),
  created_on: daysAgo(500 + i * 60),
  primaryDevice: i === 1 ? 'true' : '',
  device_profile: 'Standard Laptop',
  eligible_for_refresh: stage === 'REFRESH_AVAILABLE' ? 'true' : 'false',
  pc_state: stage,
  actions: { canVisible: true, canRegisterOwnership: false, canRefresh: stage === 'REFRESH_AVAILABLE', canReturn: true, canReportBroken: true, canReportLost: true },
  process_stage: { stage: stage || '', request_number: stage ? `RITM00${4400 + i}` : '', request_type: stage ? 'PC_REFRESH' : '', asset_eyebrow: stage ? 'Refresh available' : '', task_eyebrow: '' },
  timeline: [],
  totalIssues: 0,
  ...extra,
});

export const ASSETS = [
  asset(1, 'Lenovo ThinkPad T14', 'Lenovo', 'Windows 11 Enterprise', 'REFRESH_AVAILABLE'),
  asset(2, 'Apple MacBook Pro 14', 'Apple', 'macOS', ''),
  asset(3, 'Apple iPhone 13', 'Apple', 'iOS', '', { model_category: 'Mobile' }),
];

const user = (name) => ({ userId: name.toLowerCase().replace(' ', '.'), name });

const incident = (n, title, state, days, category = 'IT support') => ({
  uid: `inc-${n}`,
  id: `inc-${n}`,
  number: `INC00${n}`,
  incidentNumber: `INC00${n}`,
  shortDescription: title,
  short_description: title,
  description: `${title}. Raised from the portal.`,
  state,
  status: state,
  category,
  priority: '3',
  createDate: daysAgo(days),
  updateDate: daysAgo(Math.max(0, days - 1)),
  createdDate: daysAgo(days),
  updatedDate: daysAgo(Math.max(0, days - 1)),
  requestedFor: user('Ana Byrne'),
  submittedBy: user('Ana Byrne'),
  assignedTo: user('Service Desk'),
  actions: { cancellable: state === 'Open', canBeReopened: state === 'Resolved', canAddComment: state !== 'Closed' },
  comments: [{ userFullName: 'Service Desk', comment: 'Thanks, we are looking into it.', createdDate: daysAgo(Math.max(0, days - 1)) }],
});

const order = (n, title, state, days, category = 'Hardware') => ({
  ...incident(n, title, state, days, category),
  uid: `ritm-${n}`,
  id: `ritm-${n}`,
  number: `RITM00${n}`,
  orderNumber: `RITM00${n}`,
  actions: { cancelable: state === 'Open' },
});

export const INCIDENTS = [
  incident(10231, 'VPN drops every few minutes at home', 'Open', 2),
  incident(10198, 'Teams camera not detected', 'Resolved', 9),
  incident(10144, 'Outlook keeps asking for password', 'In Progress', 5, 'Email'),
  incident(9870, 'Cannot access shared finance drive', 'Closed', 30, 'Access'),
];

export const ORDERS = [
  order(4410, 'Second monitor', 'Action Required', 4),
  order(4388, 'Laptop refresh — ThinkPad T14', 'Open', 6),
  order(4301, 'Noise-cancelling headset', 'Closed', 21, 'Accessories'),
];

const list = (items, query) => ({ items: page(items, query), totalItems: items.length, data: page(items, query), totalCount: items.length });
const find = (items, q) => items.find((t) => [t.number, t.uid].includes(q.number || q.ticket_number || q.uid || q.id)) || items[0];

export const routes = [
  // shell
  { method: 'GET', path: '/appdb/getVariables', handler: () => Object.entries(SETTINGS).map(([variable_name, value]) => ({ variable_name, value })) },
  { method: 'GET', path: '/appdb/getTenant', handler: () => ({ name: 'Oakline', code: 'oakline', logo: placeholder('Oakline', 120, 40), languages: ['en', 'de'], features: {} }) },
  { method: 'GET', path: '/appdb/getConfig', handler: ({ query }) => ({ name: query.config_name, value: CONFIG[query.config_name] || '' }) },
  { method: 'GET', path: '/appdb/getPwdConfiguration', handler: () => ({ value: { secretKey_change_url: '#' } }) },
  { method: 'GET', path: '/appdb/getAttachmentExtension', handler: () => ({ value: '.png,.jpg,.pdf,.docx,.txt' }) },
  { method: 'GET', path: '/appdb/getURLs', handler: () => [{ heading: 'Service desk', title: 'Service desk', url: '#' }, { heading: 'IT policies', title: 'IT policies', url: '#' }] },
  { method: 'GET', path: '/cmdb/userInfo', handler: () => [DEMO_USER] },
  { method: 'GET', path: '/cmdb/checkUserPilotMode', handler: () => ({ success: true }) },
  { method: 'GET', path: '/user/checkUserDxcGear', handler: () => ({ results: false }) },
  { method: '*', path: /^\/cache\//, handler: () => ({ status: 'ok' }) },

  // technology
  { method: 'GET', path: '/cmdb/getMyAssets', handler: () => ASSETS },
  { method: 'GET', path: '/cmdb/getAsset', handler: ({ query }) => [ASSETS.find((a) => [a.uid, a.serial_number].includes(query.uid || query.asset_id || query.id || query.serial_number)) || ASSETS[0]] },
  { method: 'GET', path: '/cmdb/eligibleRefreshAssets', handler: () => ASSETS.filter((a) => a.pc_state === 'REFRESH_AVAILABLE') },
  { method: 'GET', path: '/asset/getBySerialNumber', handler: ({ query }) => [ASSETS.find((a) => a.serial_number === query.serial_number) || ASSETS[0]] },
  { method: 'POST', path: '/ws/rest/pclifecycle/request', handler: () => ({ success: true, request_number: 'RITM0004501' }) },
  { method: 'POST', path: '/shipping/addressValidation', handler: ({ body }) => ({ valid: true, address: body }) },

  // knowledge
  { method: 'GET', path: '/knowledge/announcements', handler: ({ query }) => ({ data: page(ANNOUNCEMENTS, query), totalCount: ANNOUNCEMENTS.length }) },
  { method: 'GET', path: '/knowledge/featured', handler: ({ query }) => ({ data: page(ARTICLES, query), totalCount: ARTICLES.length }) },
  { method: 'GET', path: '/knowledge/news', handler: () => ({ data: ARTICLES.slice(0, 3), totalCount: 3 }) },
  { method: 'GET', path: '/knowledge/search', handler: ({ query }) => {
      const q = String(query.query || query.keyword || query.refine || '').toLowerCase();
      const hits = ARTICLES.filter((a) => !q || `${a.title} ${a.description}`.toLowerCase().includes(q));
      return { data: page(hits, query), totalCount: hits.length, items: page(hits, query), totalItems: hits.length };
    } },
  { method: 'GET', path: '/knowledge/filterCategory', handler: () => ({
      knowledge_base: [{ label: 'IT', value: 'IT', count: ARTICLES.length }],
      category_tree: [...new Set(ARTICLES.map((a) => a.category))].map((c) => ({ label: c, value: c, children: [] })),
    }) },
  { method: 'GET', path: '/knowledge/retrieve', handler: ({ query }) => ARTICLES.find((a) => a.kbNumber === query.number) || ARTICLES[0] },
  { method: 'GET', path: '/knowledge/retrieveTopViewByCate', handler: () => ({ data: ARTICLES.slice(0, 5), totalCount: 5 }) },
  { method: 'GET', path: '/knowledge/retrieveUsefulPercentage', handler: () => ({ percentage: 87, total: 23 }) },
  { method: 'GET', path: /^\/knowledge\/(ratings|usefuls|comments|latestComment|attachments)$/, handler: () => ({ data: [], totalCount: 0 }) },
  { method: '*', path: /^\/knowledge\//, handler: () => ({ status: 'ok' }) },

  // tickets
  { method: 'GET', path: '/incident/search', handler: ({ query }) => list(INCIDENTS, query) },
  { method: 'GET', path: '/order/search', handler: ({ query }) => list(ORDERS, query) },
  { method: 'GET', path: '/incident/getByNumber', handler: ({ query }) => find(INCIDENTS, query) },
  { method: 'GET', path: '/order/getByNumber', handler: ({ query }) => find(ORDERS, query) },
  { method: 'GET', path: '/incident/resolved', handler: ({ query }) => list(INCIDENTS.filter((t) => t.state === 'Resolved'), query) },
  { method: 'GET', path: /^\/(incident|order)\/getFilters$/, handler: () => [
      { label: 'Status', value: 'states', children: ['Open', 'In Progress', 'Action Required', 'Resolved', 'Closed'].map((s) => ({ label: s, value: s })) },
    ] },
  { method: 'GET', path: /^\/(incident|request)\/activities$/, handler: () => [] },
  { method: 'GET', path: /^\/(incident|order)\/getAttachments$/, handler: () => [] },
  { method: 'POST', path: /^\/(incident|order)\/addComment$/, handler: () => ({ success: true }) },
  { method: 'POST', path: '/incident/reopen', handler: () => ({ success: true }) },
  { method: '*', path: /^\/(incident|order)\//, handler: () => ({ success: true }) },
];
