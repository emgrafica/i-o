// Demo shim for @azure/msal-react.
import React from 'react';
import { PublicClientApplication } from './msal-browser.js';
const instance = new PublicClientApplication();
export const MsalProvider = ({ children }) => <>{children}</>;
export const useMsal = () => ({ instance, accounts: [], inProgress: 'none' });
export const useIsAuthenticated = () => true;
export const AuthenticatedTemplate = ({ children }) => <>{children}</>;
export const UnauthenticatedTemplate = () => null;
