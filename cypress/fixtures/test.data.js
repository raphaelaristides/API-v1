const testData = {
  api: {
    baseUrl: 'http://localhost:3001',
    endpoints: {
      customers: '/customers'
    }
  },
  validFilters: {
    page: 1,
    limit: 2,
    size: 'Medium',
    industry: 'Technology'
  },
  expectedErrors: {
    invalidPage: 'Invalid page or limit. Both must be positive numbers.',
    invalidSize: 'Unsupported size value. Supported values are All, Small, Medium, Enterprise, Large Enterprise, and Very Large Enterprise.',
    invalidIndustry: 'Unsupported industry value. Supported values are All, Logistics, Retail, Technology, HR, and Finance.'
  }
}

module.exports = testData
