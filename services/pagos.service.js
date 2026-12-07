const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function getPagosServicios(subdominio, idscontrato) {
  const { sequelize } = await getTenantModels(subdominio);

  return sequelize.queryRaw("SELECT * FROM SP_CONSULTAR_ABONOS(?)", {
    replacements: [idscontrato],
  });
}

async function getTipoPagos(subdominio, parametros = {}) {
  const { TipoPago } = await getTenantModels(subdominio);
  const filtros = construirFiltros(parametros, TipoPago);
  const tieneFiltros = Object.keys(filtros).length > 0;
  const where = tieneFiltros ? filtros : { estado: 1 };

  return TipoPago.findAll({
    where,
    order: [["tipopago", "ASC"]],
  });
}

module.exports = {
  getPagosServicios,
  getTipoPagos,
};
