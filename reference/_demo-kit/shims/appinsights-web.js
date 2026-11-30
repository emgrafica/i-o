// Demo shim for @microsoft/applicationinsights-web.
export class ApplicationInsights {
  constructor(opts) { this.config = opts?.config || {}; }
  loadAppInsights() { return this; }
  trackEvent() {} trackPageView() {} trackException() {} trackTrace() {} trackMetric() {}
  setAuthenticatedUserContext() {} clearAuthenticatedUserContext() {} flush() {}
}
