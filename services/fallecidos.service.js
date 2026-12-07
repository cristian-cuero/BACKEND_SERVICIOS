const { getTenantModels } = require("../database/orm/TenantDatabaseManager");
const { decodificarResultados } = require("../helpers/dbDecoder");

async function loadFallecidos(subdominio, desde, hasta) {
  const { sequelize } = await getTenantModels(subdominio);

  const resultados = await sequelize.queryRaw(
    "SELECT * FROM P_CARGARORDENES(?, ?)",
    { replacements: [desde, hasta] }
  );

  return decodificarResultados(resultados);
}

async function loadFallecidosByParam(subdominio, dato, parametro) {
  const { sequelize } = await getTenantModels(subdominio);

  const resultados = await sequelize.queryRaw(
    "SELECT * FROM SP_CONSULTAR_FALLECIDO(?, ?)",
    { replacements: [dato, parametro] }
  );

  return decodificarResultados(resultados);
}

async function loadPrestacionQuery(subdominio, idcontrato) {
  const { sequelize } = await getTenantModels(subdominio);

  const resultados = await sequelize.queryRaw(
    "SELECT * FROM SP_CONSULTAR_PRESTACION(?)",
    { replacements: [idcontrato] }
  );

  return decodificarResultados(resultados);
}

module.exports = {
  loadFallecidos,
  loadFallecidosByParam,
  loadPrestacionQuery,
};
