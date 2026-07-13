const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3001',
    env: {
      apiUrl: 'http://localhost:3001'
    },
    setupNodeEvents(on, config) {
      // Implementar event listeners se necessário
    }
  }
})