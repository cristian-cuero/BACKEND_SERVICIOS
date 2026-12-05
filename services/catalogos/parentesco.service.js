const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function obtenerParentescos(subdominio, parametros = {}) {
  const { Parentesco } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, Parentesco.queryableFields);

  return Parentesco.findAll({
    where,
  });
}

module.exports = {
  obtenerParentescos,
};
