const { Op } = require("@cristian_cuero/firebird-orm");
const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function obtenerTiposServicio(subdominio, parametros = {}) {
  const { TipoServicio } = await getTenantModels(subdominio);
  const filtros = construirFiltros(parametros, TipoServicio);

  const tiposServicio = await TipoServicio.findAll({
    attributes: ["descripcion"],
    where: {
      [Op.and]: [{ estado: 0 }, filtros],
    },
    order: [["descripcion", "ASC"]],
  });

  // Mantener la forma de respuesta del SELECT DESCRIPCION histórico.
  return tiposServicio.map((tipo) => ({
    DESCRIPCION: tipo.descripcion,
  }));
}

module.exports = {
  obtenerTiposServicio,
};
