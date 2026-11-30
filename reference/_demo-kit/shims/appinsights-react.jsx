// Demo shim for @microsoft/applicationinsights-react-js: telemetry is a no-op.
import React, { createContext, useContext } from 'react';
export class ReactPlugin { constructor() { this.identifier = 'ReactPlugin'; } trackEvent() {} trackPageView() {} trackException() {} }
export const AppInsightsContext = createContext(new ReactPlugin());
export const useAppInsightsContext = () => useContext(AppInsightsContext);
export const useTrackEvent = () => () => {};
export const useTrackMetric = () => () => {};
export const withAITracking = (_p, C) => C;
export const AppInsightsErrorBoundary = ({ children }) => <>{children}</>;
