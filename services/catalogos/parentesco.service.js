const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function obtenerParentescos(subdominio, parametros = {}) {
  const { Parentesco, queryableFields } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, queryableFields);

  return Parentesco.findAll({
    where,
  });
}

module.exports = {
  obtenerParentescos,
};
