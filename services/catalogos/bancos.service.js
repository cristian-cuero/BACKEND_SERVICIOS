const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function getBancos(subdominio, parametros = {}) {
  const { Bancos } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, Bancos);

  return Bancos.findAll({
    where,
    order: [["banco", "ASC"]],
  });
}

module.exports = { getBancos };
