const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function obtenerIglesias(subdominio, parametros = {}) {
  const { Iglesias } = await getTenantModels(subdominio);
  const filtros = construirFiltros(parametros, Iglesias);

  return Iglesias.findAll({
    attributes: ["idiglesia", "iglesia", "ciudad"],
    where: filtros,
    order: [["iglesia", "ASC"]],
  });
}

module.exports = {
  obtenerIglesias,
};
