const { getTenantModels } = require("../../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../../helpers/queryValidator");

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
  const { CategoriasGrupo } = await getTenantModels(subdominio);
  const where = construirFiltros(parametros, CategoriasGrupo);

  return CategoriasGrupo.findAll({
    where,
    order: [["nombre", "ASC"]],
  });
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
