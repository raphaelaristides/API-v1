const testData = require('../fixtures/test.data')
const customersService = require('../support/api/services/customersService')
const ResponseValidator = require('../support/validators/responseValidator')
const CustomerValidator = require('../support/validators/customerValidator')

describe('API Customers', () => {
  context('Quando a requisição é válida', () => {
    it('Validar listagem de customers com sucesso', () => {
      const query = {
        page: testData.validFilters.page,
        limit: testData.validFilters.limit,
        size: testData.validFilters.size,
        industry: testData.validFilters.industry
      }

      customersService.listarCustomers(query).then((response) => {
        ResponseValidator.validarStatus200(response)
        ResponseValidator.validarCorpoComClientes(response)
        CustomerValidator.validarPaginacao(response, query)
        CustomerValidator.validarListaFiltrada(response, query)
      })
    })
  })

  context('Quando a requisição possui parâmetros inválidos', () => {
    it('Validar retorno de erro ao informar page negativo', () => {
      customersService.listarCustomers({ page: -1, limit: 2 }).then((response) => {
        ResponseValidator.validarStatus400(response)
        ResponseValidator.validarMensagemErro(response, testData.expectedErrors.invalidPage)
      })
    })

    it('Validar retorno de erro ao informar size inválido', () => {
      customersService.listarCustomers({ page: 1, limit: 2, size: 'Mega' }).then((response) => {
        ResponseValidator.validarStatus400(response)
        ResponseValidator.validarMensagemErro(response, testData.expectedErrors.invalidSize)
      })
    })

    it('Validar retorno de erro ao informar industry inválido', () => {
      customersService.listarCustomers({ page: 1, limit: 2, industry: 'Mining' }).then((response) => {
        ResponseValidator.validarStatus400(response)
        ResponseValidator.validarMensagemErro(response, testData.expectedErrors.invalidIndustry)
      })
    })

    it('Validar retorno de erro ao informar limit negativo', () => {
      customersService.listarCustomers({ page: 1, limit: -1 }).then((response) => {
        ResponseValidator.validarStatus400(response)
        ResponseValidator.validarMensagemErro(response, testData.expectedErrors.invalidPage)
      })
    })
  })
})
