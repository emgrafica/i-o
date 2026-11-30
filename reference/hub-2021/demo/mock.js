// Local demo data for the 2021 hub portal. Fictional "Oakline" organisation.
// Nothing here comes from a customer system.
import { daysAgo, page, placeholder } from '../../_demo-kit/axios-mock.js';
import deviceFormQuestions from '../src/services/dummyData/requestDeviceForm.json';

export const DEMO_USER = {
  uid: 'demo-user-0001',
  name: 'Ana Byrne',
  user_name: 'ana.byrne',
  avatar_name: 'AB',
  first_name: 'Ana',
  last_name: 'Byrne',
  employee_number: 'OAK-1042',
  mobile_phone: '+353 1 555 0142',
  time_zone: 'Europe/Dublin',
  timeZone: 'Europe/Dublin',
  city: 'Dublin',
  state: 'Leinster',
  country: 'Ireland',
  preferred_language: 'en',
  manager_name: 'Cian Walsh',
  location: 'Oakline Dublin — Grand Canal',
  locationId: 'loc-dub-01',
  email: 'ana.byrne@oakline.example',
  allowAccess: true,
  avatar: null,
};

export const SETTINGS = {
  PORTAL_NAME: 'i-o hub',
  BROWSER_NAME: 'i-o hub · 2021 demo',
  MAIN_LOGO: placeholder('i-o', 120, 40),
  FAVICON: placeholder('i-o', 32, 32),
  FAVICON_DARK: placeholder('i-o', 32, 32),
  PASSWORD_REMINDER_DAYS: '14',
  PASSWORD_EXPIRED_DAYS: '90',
  SUPPORT_DESK_PHONE_NUMBER: '+353 1 555 0100',
  OFFENSIVE_WORD: 'badword,worseword',
  INCIDENT_RESOLVE_REQUIRED_COMMENT: 'true',
  INCIDENT_REOPEN_REQUIRED_COMMENT: 'true',
  DISALLOW_RE_OPEN_INCIDENT_PRIORITY: '["1","2"]',
  AllowReopenResolvedTicket: 'true',
};

const kb = (n, name, content, type = 'How-to', days = 10) => ({
  kbNumber: `KB00${n}`,
  kbName: name,
  kbContent: content,
  kbType: type,
  kbRating: 4,
  short_description: name,
  lastUpdated: daysAgo(days),
  fromDays: days,
  image: placeholder(name.split(' ').slice(0, 2).join(' ')),
  category: type,
  viewCount: 100 + n,
});

export const ARTICLES = [
  kb(1001, 'Connect to the office Wi-Fi', '<p>Choose <b>Oakline-Staff</b>, sign in with your work account and accept the certificate.</p><ol><li>Open Wi-Fi settings.</li><li>Select Oakline-Staff.</li><li>Sign in.</li></ol>', 'How-to', 3),
  kb(1002, 'Set up multi-factor authentication', '<p>Install the authenticator app, then scan the QR code shown at sign-in.</p>', 'Security', 5),
  kb(1003, 'Request a new laptop', '<p>Eligible devices are listed in the Marketplace. Pick a model and submit the request form.</p>', 'Devices', 8),
  kb(1004, 'Reset your password', '<p>Use self-service reset from the sign-in page. Passwords expire every 90 days.</p>', 'Accounts', 12),
  kb(1005, 'Book a desk', '<p>Desks can be booked up to two weeks ahead from the workplace app.</p>', 'Workplace', 20),
  kb(1006, 'Printing from your laptop', '<p>Send to <b>Follow-Me</b> and release the job at any printer with your badge.</p>', 'How-to', 25),
  kb(1007, 'Working from home checklist', '<p>VPN, headset, a second screen and a stable connection.</p>', 'Workplace', 30),
  kb(1008, 'Report a lost or stolen device', '<p>Call the service desk straight away so the device can be locked remotely.</p>', 'Security', 40),
];

const device = (i, model, profile, pc_state, kbIndex, extra = {}) => ({
  uid: `dev-${i}`,
  serial_number: `OAK${100000 + i}`,
  display_name: `OAK-${4200 + i} - ${model}`,
  asset_tag: `OAK-${4200 + i}`,
  state: 'In use',
  company: 'Oakline',
  model_category: 'Computer',
  model,
  model_number: `M${i}0`,
  manufacturer: model.split(' ')[0],
  assigned_date: daysAgo(400 + i * 30),
  created_on: daysAgo(500 + i * 30),
  eligible_for_refresh: pc_state === 'REFRESH_AVAILABLE' ? 'true' : 'false',
  refresh_action: 'Continue',
  substate: pc_state === 'BEING_REFRESHED' ? 'Being Refreshed' : null,
  refresh_process: 'Automatic',
  pc_state,
  device_profile: profile,
  device_type: profile.includes('Desktop') ? 'Desktop' : 'Laptop',
  knowledge: kbIndex == null ? {} : { kbNumber: ARTICLES[kbIndex].kbNumber, kbName: ARTICLES[kbIndex].kbName, kbContent: 'Read the guide' },
  image: placeholder(model),
  ...extra,
});

export const MY_DEVICES = [
  device(1, 'Lenovo ThinkPad T14', 'Standard Laptop', 'REFRESH_AVAILABLE', null),
  device(2, 'Dell OptiPlex 7090', 'Standard Desktop', 'BEING_REFRESHED', 2),
  device(3, 'Apple iPhone 13', 'Mobile', '', null, { model_category: 'Mobile' }),
];

export const MARKETPLACE = [
  { id: 'mp-1', snow_cat_item_id: 'cat-1', device_profile: 'Standard Laptop', experience: 'PC Refresh', description: 'Lenovo ThinkPad T14 Gen 3', available_refresh: true, image: placeholder('ThinkPad T14') },
  { id: 'mp-2', snow_cat_item_id: 'cat-2', device_profile: 'Enhanced Laptop', experience: 'PC Refresh', description: 'Dell Latitude 7430', available_refresh: true, image: placeholder('Latitude 7430') },
  { id: 'mp-3', snow_cat_item_id: 'cat-3', device_profile: 'Standard Desktop', experience: 'PC Refresh', description: 'HP EliteDesk 800', available_refresh: false, image: placeholder('EliteDesk 800') },
  { id: 'mp-4', snow_cat_item_id: 'cat-4', device_profile: 'Mac Laptop', experience: 'New starter', description: 'Apple MacBook Pro 14"', available_refresh: false, image: placeholder('MacBook Pro') },
  { id: 'mp-5', snow_cat_item_id: 'cat-5', device_profile: 'Accessory', experience: 'Accessories', description: 'USB-C dock + 27" monitor', available_refresh: false, image: placeholder('Dock + monitor') },
  { id: 'mp-6', snow_cat_item_id: 'cat-6', device_profile: 'Headset', experience: 'Accessories', description: 'Noise-cancelling headset', available_refresh: false, image: placeholder('Headset') },
];

const comment = (who, text, days) => ({ userFullName: who, comment: text, createdDate: daysAgo(days, 11) });

export const TICKETS = [
  { number: 'INC0010231', short_description: 'VPN drops every few minutes at home', description: 'Started after the last update.', state: 'Open', priority: '3', createdDate: daysAgo(2), updatedDate: daysAgo(1),
    comments: [comment('Ana Byrne', 'It happens on both Wi-Fi and cable.', 2), comment('Service Desk', 'Thanks — we have pushed a new VPN profile. Please restart and let us know.', 1)] },
  { number: 'INC0010198', short_description: 'Teams camera not detected', description: 'External webcam not listed.', state: 'Resolved', priority: '4', createdDate: daysAgo(9), updatedDate: daysAgo(6),
    comments: [comment('Service Desk', 'Driver reinstalled remotely.', 6)] },
  { number: 'RITM0004410', short_description: 'Request: second monitor', description: '27" monitor for home office.', state: 'Action Required', priority: '4', createdDate: daysAgo(4), updatedDate: daysAgo(3),
    comments: [comment('Service Desk', 'Please confirm your delivery address.', 3)] },
  { number: 'INC0009870', short_description: 'Cannot access shared finance drive', description: 'Access denied.', state: 'Closed', priority: '3', createdDate: daysAgo(30), updatedDate: daysAgo(27), comments: [] },
];

export const LINKS = [
  { heading: 'Service desk', title: 'Service desk', url: '#' },
  { heading: 'Workplace app', title: 'Workplace app', url: '#' },
  { heading: 'IT policies', title: 'IT policies', url: '#' },
  { heading: 'Accessibility', title: 'Accessibility', url: '#' },
];

export const FEEDBACK = [
  { userFullName: 'Ana Byrne', comment: 'Clear and quick, thanks.', createdDate: daysAgo(4), rating: 5, useful: true },
  { userFullName: 'Liam Murphy', comment: 'Worked first time.', createdDate: daysAgo(9), rating: 4, useful: true },
];

const findTicket = (n) => TICKETS.find((t) => t.number === n) || TICKETS[0];

export const routes = [
  { method: 'GET', path: '/appdb/getVariables', handler: () => Object.entries(SETTINGS).map(([variable_name, value]) => ({ variable_name, value })) },
  { method: 'GET', path: '/cmdb/userInfo', handler: () => [DEMO_USER] },
  { method: 'GET', path: '/appdb/checkPilotUser', handler: () => ({ allowed_access: true }) },
  { method: 'GET', path: '/appdb/getURLs', handler: () => LINKS },
  { method: 'GET', path: '/appdb/getMarketplaces', handler: () => MARKETPLACE },
  { method: 'GET', path: '/appdb/getMarketplaceDetail', handler: ({ query }) => MARKETPLACE.find((m) => m.id === query.id) || MARKETPLACE[0] },
  { method: 'GET', path: '/appdb/getQuestions', handler: () => deviceFormQuestions },
  { method: 'POST', path: '/request/proceedcatalogItem', handler: () => ({ number: 'RITM0004501', message: 'Request submitted (demo)' }) },
  { method: 'GET', path: '/cmdb/getMyDevices', handler: () => MY_DEVICES },
  { method: 'GET', path: '/cmdb/getAssetHardwares', handler: () => MY_DEVICES },

  { method: 'GET', path: '/knowledge/search', handler: ({ query }) => {
      const q = String(query.query || '').toLowerCase();
      const hits = ARTICLES.filter((a) => !q || `${a.kbName} ${a.kbContent}`.toLowerCase().includes(q));
      return { data: page(hits, query), totalCount: hits.length };
    } },
  { method: 'GET', path: '/knowledge/retrieveFeatured', handler: ({ query }) => ({ data: page(ARTICLES, query), totalCount: ARTICLES.length }) },
  { method: 'GET', path: '/knowledge/retrieveTopViewByCate', handler: () => ({ data: ARTICLES.slice(0, 5), totalCount: 5 }) },
  { method: 'GET', path: '/knowledge/retrieve', handler: ({ query }) => ({ ...(ARTICLES.find((a) => a.kbNumber === query.number) || ARTICLES[0]), noEmbedAttachments: [] }) },
  { method: 'GET', path: '/knowledge/attachments', handler: () => [] },
  { method: 'GET', path: '/knowledge/retrieveFeedbacks', handler: ({ query }) => ({ data: page(FEEDBACK, query), totalCount: FEEDBACK.length }) },
  { method: 'POST', path: '/knowledge/provideFeedback', handler: ({ body }) => { FEEDBACK.unshift({ userFullName: DEMO_USER.name, comment: body?.comments || body?.kb_comments || 'Rated', createdDate: daysAgo(0), rating: body?.rating || 5 }); return { status: 'ok' }; } },
  { method: 'POST', path: '/knowledge/viewCount', handler: () => ({ status: 'ok' }) },

  { method: 'GET', path: '/retrieveWhatsnew', handler: () => ({
      announcements: [{ number: 'ANN001', kbNumber: ARTICLES[1].kbNumber, kbName: 'Multi-factor sign-in is now required', kbContent: 'Set it up before Friday to keep access.', short_description: 'MFA rollout', image: placeholder('Security'), type: 'announcement' }],
      pc_refresh: MY_DEVICES.filter((d) => d.pc_state),
      tickets: TICKETS.filter((t) => t.state !== 'Closed').slice(0, 2),
      featured_articles: ARTICLES.slice(0, 4),
    }) },

  { method: 'GET', path: '/supportRequests/getAll', handler: ({ query }) => ({ data: page(TICKETS, query), totalCount: TICKETS.length }) },
  { method: 'GET', path: '/incident/retrieveByNumber', handler: ({ query }) => findTicket(query.ticket_number) },
  { method: 'GET', path: '/request/retrieveRequestItemByNumber', handler: ({ query }) => findTicket(query.ticket_number) },
  { method: 'POST', path: /\/(incident|request\/requestItem)\/addComment$/, handler: ({ body }) => {
      const t = findTicket(body?.ticket_number || body?.number);
      t.comments.push(comment(DEMO_USER.name, body?.comments || body?.comment || '', 0));
      t.updatedDate = daysAgo(0);
      return { status: 'ok' };
    } },
  { method: 'POST', path: /^\/incident\/(\w+)$/, handler: ({ body, match }) => {
      const t = findTicket(body?.ticket_number || body?.number);
      const action = match[1].toLowerCase();
      if (action.includes('resolve')) t.state = 'Resolved';
      if (action.includes('reopen')) t.state = 'Open';
      if (body?.comments) t.comments.push(comment(DEMO_USER.name, body.comments, 0));
      return { status: 'ok' };
    } },
  { method: 'POST', path: '/cache/clearPolicy', handler: () => ({ status: 'ok' }) },
];
