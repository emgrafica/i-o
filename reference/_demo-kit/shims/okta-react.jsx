// Demo shim for @okta/okta-react: always signed in as the demo user.
import React, { createContext, useContext } from 'react';
import { Route } from 'react-router-dom';
import { demoOktaAuth } from './okta-auth-js.js';

const authState = { isAuthenticated: true, isPending: false, accessToken: { accessToken: 'demo' }, idToken: { idToken: 'demo' } };
const Ctx = createContext({ oktaAuth: demoOktaAuth, authState });

export function Security({ oktaAuth, children }) {
  return <Ctx.Provider value={{ oktaAuth: oktaAuth || demoOktaAuth, authState }}>{children}</Ctx.Provider>;
}
export const SecureRoute = Route;
export function LoginCallback() { return null; }
export const useOktaAuth = () => useContext(Ctx);
export const withOktaAuth = (C) => (props) => <C {...props} {...useOktaAuth()} />;
export const OktaContext = Ctx;
