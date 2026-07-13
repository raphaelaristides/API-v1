const ResponseValidator = {
  validarStatus200(response) {
    expect(response.status, 'Status HTTP esperado').to.eq(200)
    return response
  },

  validarStatus400(response) {
    expect(response.status, 'Status HTTP esperado').to.eq(400)
    return response
  },

  validarCorpoComClientes(response) {
    expect(response.body, 'Corpo da resposta').to.have.property('customers').that.is.an('array')
    expect(response.body, 'Corpo da resposta').to.have.property('pageInfo').that.is.an('object')
    expect(response.body.pageInfo, 'pageInfo').to.include.keys('currentPage', 'totalPages', 'totalCustomers')
    return response
  },

  validarMensagemErro(response, expectedMessage) {
    expect(response.body, 'Mensagem de erro').to.have.property('error').that.eq(expectedMessage)
    return response
  }
}

module.exports = ResponseValidator
