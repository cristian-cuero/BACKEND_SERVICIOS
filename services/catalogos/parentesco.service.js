const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

const FILTROS_PERMITIDOS = ["IDPARENTESCO", "PARENTESCO"];

async function obtenerParentescos(subdominio, parametros = {}) {
  const where = construirFiltros(parametros, FILTROS_PERMITIDOS);
  const { Parentesco } = await getTenantModels(subdominio);

  return Parentesco.findAll({
    where,
  });
}

module.exports = {
  obtenerParentescos,
};
