const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function getEjercito(subdominio, parametros = {}) {
  const { Ejercito } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, Ejercito);

  return Ejercito.findAll({ where });
}

module.exports = {
  getEjercito,
};
