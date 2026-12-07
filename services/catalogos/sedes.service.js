const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function obtenerSedes(subdominio, parametros = {}) {
  const { Sedes } = await getTenantModels(subdominio);
  const filtros = { ...parametros };

  // El endpoint histórico recibe IDSEDE, pero la columna real de TBLSEDES es ID.
 
  const where = construirFiltros(filtros, Sedes);

  return Sedes.findAll({
    where,
    order: [["sede", "ASC"]],
  });
}

module.exports = {
  obtenerSedes,
};
