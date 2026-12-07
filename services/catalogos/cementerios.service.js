const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function getCementerios(subdominio, parametros = {}) {
  const { Cementerios } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, Cementerios);

  return Cementerios.findAll({
    where,
    order: [["ciudad", "ASC"]],
  });
}

async function getCiudadesCementerio(subdominio) {
  const { sequelize } = await getTenantModels(subdominio);

  return sequelize.queryRaw(
    "SELECT DISTINCT UPPER(CIUDAD) AS CIUDAD FROM TBLCEMENTERIOS ORDER BY CIUDAD"
  );
}

module.exports = {
  getCementerios,
  getCiudadesCementerio,
};
