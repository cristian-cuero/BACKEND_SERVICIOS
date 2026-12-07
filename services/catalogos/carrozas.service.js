const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

async function getCarrozas(subdominio, parametros = {}) {
  const { Carrozas } = await getTenantModels(subdominio);
  const filtros = construirFiltros(parametros, Carrozas);

  // Este catálogo solo expone vehículos activos, igual que la consulta anterior.
  const where = { ...filtros, estado: 0 };

  const carrozas = await Carrozas.findAll({
    attributes: ["placa", "marca", "color"],
    where,
    order: [["placa", "ASC"]],
  });

  return carrozas.map(({ placa, marca, color }) => ({
    PLACA: [placa, marca, color].filter((valor) => valor !== null && valor !== undefined && valor !== "").join(" "),
  }));
}

module.exports = { getCarrozas };
