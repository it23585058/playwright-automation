const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  use: {
    headless: false,   // browser visible (examiner likes)
    viewport: { width: 1280, height: 720 }
  }
});
