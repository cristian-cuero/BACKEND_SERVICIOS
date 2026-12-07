
const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");


async function obtenerTiposIdentificacion(subdominio, parametros = {}) {
  const { tipoidentificacion } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, tipoidentificacion);

  const tiposIdentificacion = await tipoidentificacion.findAll({
    attributes: ["descripcion"],
    where,
    order: [["descripcion", "ASC"]],        
  });

  // Mantener la forma de respuesta del SELECT DESCRIPCION histórico.
  return tiposIdentificacion
}

module.exports = {
  obtenerTiposIdentificacion,
};
