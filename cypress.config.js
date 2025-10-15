const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require("cypress-mochawesome-reporter/plugin")(on);
    },
    trashAssetsBeforeRuns: false,
    viewportWidth: 1920,
    viewportHeight: 1080,
    scrollBehavior: false,
    testIsolation: false,
    screenshotsFolder: "screenshots",
    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      reportDir: "cypress/reports",
      overwrite: false,
      html: true,
      json: true,
      charts: true,
      reportPageTitle: "Cypress Test Report",
      embeddedScreenshots: false,
      inlineAssets: true,
      saveAllAttempts: false,
    },
  },
});
