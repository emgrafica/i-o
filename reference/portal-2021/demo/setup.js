// Demo mode: seed a signed-in session and answer every API call from demo/mock.js.
import axios from 'axios';
import { installAxiosMock } from '../../_demo-kit/axios-mock.js';
import { routes, DEMO_USER, SETTINGS } from './mock.js';

installAxiosMock(axios, routes, { latencyMs: 200 });

localStorage.setItem('SETTINGS', JSON.stringify(SETTINGS));
localStorage.setItem('CURRENT_USER', JSON.stringify(DEMO_USER));
localStorage.setItem('WELCOME_MODAL_SHOWN', 'true');
document.title = SETTINGS.BROWSER_NAME;
if (location.pathname === '/' || location.pathname.startsWith('/login')) history.replaceState(null, '', '/home');

console.info('%c[demo] i-o portal 2021 — local demo, mock data only', 'font-weight:bold');
