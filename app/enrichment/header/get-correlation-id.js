const { randomUUID } = require('node:crypto')

const getCorrelationId = (correlationId) => {
  return correlationId ?? randomUUID()
}

module.exports = {
  getCorrelationId
}
