const config = {
  testDir: "./tests",
  testMatch: "**/*.spec.js",
  retries: 0,
  workers: 2,

  timeout: 30 * 1000,

  expect: {
    timeout: 5000,
  },

  reporter: [["html"], ["allure-playwright"]],

  projects: [
    {
      name: "chrome",
      use: {
        browserName: "chromium",
        channel: "chrome",
        headless: false,

        launchOptions: {
          args: ["--start-maximized"],
        },

        viewport: null,
        screenshot: "on",
        video: "retain-on-failure",
        ignoreHttpsErrors: true,
        permissions: ["geolocation"],
        trace: "on",
      },
    },

    {
      name: "edge",
      use: {
        browserName: "chromium",
        channel: "msedge",
        headless: true,

        launchOptions: {
          args: ["--start-maximized"],
        },

        viewport: null,
        screenshot: "on",
        video: "retain-on-failure",
        ignoreHttpsErrors: true,
        permissions: ["geolocation"],
        trace: "on",
      },
    },

    // ================================
    // NEW: FIREFOX BROWSER ADDED
    // ================================
    {
      name: "firefox",
      use: {
        browserName: "firefox",
        headless: true,

        viewport: {
          width: 1920,
          height: 1080,
        },

        screenshot: "on",
        video: "retain-on-failure",
        ignoreHttpsErrors: true,
        permissions: ["geolocation"],
        trace: "on",
      },
    },
  ],
};

module.exports = config;
