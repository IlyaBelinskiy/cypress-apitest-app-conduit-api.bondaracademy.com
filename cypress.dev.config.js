const { defineConfig } = require("cypress");

module.exports = defineConfig({

  env: {
    email: 'punkDEV@xyz.com',
    password: 'punkDEV1987',
    apiUrl: 'https://conduit-api.bondaracademy.com/api'
  },

  e2e: {
    baseUrl: 'https://conduit.bondaracademy.com/',
    setupNodeEvents(on, config) {
      // implement node event listeners here
      config.env.email = process.env.EMAIL,
      config.env.password = process.env.PASSWORD
      return config
    },
  },
  viewportWidth: 1280,
  viewportHeight: 720
});
