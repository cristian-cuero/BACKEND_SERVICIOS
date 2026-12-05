const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");

const FILTROS_PERMITIDOS = new Set(["IDPARENTESCO", "PARENTESCO"]);

async function obtenerParentescos(subdominio, parametros = {}) {
  const { Parentesco } = await getTenantModels(subdominio);
  const where = {};

  for (const [campo, valor] of Object.entries(parametros)) {
    if (FILTROS_PERMITIDOS.has(campo) && valor !== undefined && valor !== null) {
      const atributo = campo.toLowerCase();
      where[atributo] = valor;
    }
  }

  return Parentesco.findAll({
    where,
  });
}

module.exports = {
  obtenerParentescos,
};
