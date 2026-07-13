const CustomerValidator = {
  validarListaFiltrada(response, query) {
    const customers = response.body.customers || []

    if (query.size && query.size !== 'All') {
      customers.forEach(customer => {
        expect(customer.size, 'Size do customer').to.eq(query.size)
      })
    }

    if (query.industry && query.industry !== 'All') {
      customers.forEach(customer => {
        expect(customer.industry, 'Industry do customer').to.eq(query.industry)
      })
    }

    return response
  },

  validarPaginacao(response, query) {
    const { page, limit } = query

    expect(response.body.pageInfo.currentPage, 'currentPage').to.eq(Number(page))
    expect(response.body.customers.length, 'Quantidade de customers').to.be.at.most(Number(limit))
    return response
  }
}

module.exports = CustomerValidator
