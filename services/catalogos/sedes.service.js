const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function obtenerSedes(subdominio, parametros = {}) {
  const { Sedes } = await getTenantModels(subdominio);
  const filtros = { ...parametros };

  // El endpoint histórico recibe IDSEDE, pero la columna real de TBLSEDES es ID.
  if (Object.prototype.hasOwnProperty.call(filtros, "IDSEDE")) {
    if (Object.prototype.hasOwnProperty.call(filtros, "ID")) {
      const error = new Error("No se puede enviar IDSEDE e ID al mismo tiempo.");
      error.statusCode = 400;
      error.code = "INVALID_QUERY";
      throw error;
    }

    filtros.ID = filtros.IDSEDE;
    delete filtros.IDSEDE;
  }

  const where = construirFiltros(filtros, Sedes);

  return Sedes.findAll({
    where,
    order: [["sede", "ASC"]],
  });
}

module.exports = {
  obtenerSedes,
};
