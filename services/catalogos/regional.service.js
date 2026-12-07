const { getTenantModels } = require("../../database/orm/TenantDatabaseManager");
const { construirFiltros } = require("../../helpers/queryValidator");

const obtenerDepartamentos = async (subdominio, parametros = {}) => {
  const { Departamentos } = await getTenantModels(subdominio);
  const filtros = { ...parametros };    

  const where = construirFiltros(filtros, Departamentos);

  return Departamentos.findAll({
    where,
    order: [["departamento", "ASC"]],
  });

}


const obtenerCiudades = async (subdominio, parametros = {}) => {
  const { Ciudad } = await getTenantModels(subdominio);
  const filtros = { ...parametros };       

  const where = construirFiltros(filtros, Ciudad);

  return Ciudad.findAll({
    where,
    order: [["municipio", "ASC"]],
  });
}


module.exports = {
  obtenerDepartamentos,
  obtenerCiudades
};