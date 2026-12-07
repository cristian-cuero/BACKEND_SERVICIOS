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
  const { Cementerios } = await getTenantModels(subdominio);

  const cementerios = await Cementerios.findAll({
    attributes: ["ciudad"],
    order: [["ciudad", "ASC"]],
  });

  const ciudades = new Set(
    cementerios.map(({ ciudad }) =>
      ciudad === null || ciudad === undefined ? null : String(ciudad).toUpperCase()
    )
  );

  return Array.from(ciudades, (ciudad) => ({ CIUDAD: ciudad }));
}

module.exports = {
  getCementerios,
  getCiudadesCementerio,
};
