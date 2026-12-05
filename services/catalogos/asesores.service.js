const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");

async function obtenerAsesores(subdominio, parametros = {}) {
  const { sequelize } = await getTenantModels(subdominio);

  let filtroCargo = "";
  const replacements = [];

  if (parametros.cargo) {
    filtroCargo = " AND C.CARGO LIKE ?";
    replacements.push(parametros.cargo);
  }

  const sql = `
    SELECT DISTINCT
      A.IDPERSONA,
      A.APELLIDOS,
      A.NOMBRES
    FROM VASESORES A
    INNER JOIN TBLCARGOS C ON C.IDCARGO = A.IDCARGO
    WHERE A.ESTADO = 0${filtroCargo}
    ORDER BY APELLIDOS, NOMBRES
  `;

  return sequelize.queryRaw(sql, { replacements });
}

module.exports = {
  obtenerAsesores,
};
