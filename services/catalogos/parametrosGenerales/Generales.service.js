const { getTenantModels } = require("../../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../../helpers/queryValidator");

// Las columnas de los filtros son identificadores SQL, no valores.
// Se validan antes de interpolarlas; los valores siempre viajan parametrizados.
function construirWhereRaw(parametros = {}) {
  if (!parametros || typeof parametros !== "object" || Array.isArray(parametros)) {
    const error = new Error("Consulta inválida: los filtros deben ser un objeto.");
    error.statusCode = 400;
    throw error;
  }

  const condiciones = [];
  const replacements = [];

  for (const [campo, valor] of Object.entries(parametros)) {
    if (valor === undefined || valor === null) continue;

    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(campo)) {
      const error = new Error(`Consulta inválida: el filtro "${campo}" no es válido.`);
      error.statusCode = 400;
      throw error;
    }

    condiciones.push(`${campo} = ?`);
    replacements.push(valor);
  }

  return {
    sql: condiciones.length ? ` WHERE ${condiciones.join(" AND ")}` : "",
    replacements,
  };
}

async function consultarCatalogoRaw(subdominio, parametros, tabla, orden) {
  const { sequelize } = await getTenantModels(subdominio);
  const { sql, replacements } = construirWhereRaw(parametros);
  const consulta = `SELECT * FROM ${tabla}${sql} ORDER BY ${orden}`;

  return sequelize.queryRaw(consulta, { replacements });
}

async function getConvenios(subdominio, parametros = {}) {
  const { Convenios } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, Convenios);

  return Convenios.findAll({
    where,
    order: [["convenio", "ASC"]],
  });
}

async function getEstadoServicio(subdominio, parametros = {}) {
  const { EstadoServicio } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, EstadoServicio);

  return EstadoServicio.findAll({
    where,
    order: [["nombre", "ASC"]],
  });
}

async function getCategorias(subdominio, parametros = {}) {
  const { Categorias } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, Categorias);

  return Categorias.findAll({
    where,
    order: [["categoria", "ASC"]],
  });
}

async function getTipoServicio(subdominio, parametros = {}) {
  const { TipoServicio } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, TipoServicio);

  return TipoServicio.findAll({
    where,
    order: [["descripcion", "ASC"]],
  });
}

async function getDepartamentos(subdominio, parametros = {}) {
  const { Departamentos } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, Departamentos);

  return Departamentos.findAll({
    where,
    order: [["departamento", "ASC"]],
  });
}

async function getAuxilios(subdominio, parametros = {}) {
  const { Auxilios } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, Auxilios);

  return Auxilios.findAll({
    where,
    order: [["auxilio", "ASC"]],
  });
}

async function getCategoriasGrupo(subdominio, parametros = {}) {
  return consultarCatalogoRaw(subdominio, parametros, "TBLCATEGORIASGRUPO", "NOMBRE ASC");
}

module.exports = {
  getConvenios,
  getEstadoServicio,
  getCategorias,
  getTipoServicio,
  getDepartamentos,
  getAuxilios,
  getCategoriasGrupo,
};
