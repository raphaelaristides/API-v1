const apiConstants = require('../../constants/api.constants')

const customersService = {
  listarCustomers(query = {}) {
    return cy.request({
      method: 'GET',
      url: `${apiConstants.baseUrl}${apiConstants.endpoints.customers}`,
      qs: query,
      failOnStatusCode: false
    })
  }
}

module.exports = customersService
