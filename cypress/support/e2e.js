// cypress/support/e2e.js
// Global support file — runs before every spec

import './commands';

// Silence unhandled React errors from appearing as test failures
Cypress.on('uncaught:exception', (err) => {
  // Don't fail tests on expected app-level errors
  if (
    err.message.includes('ResizeObserver') ||
    err.message.includes('Non-Error promise rejection')
  ) {
    return false;
  }
});
