const { validarTenant } = require("../../../helpers/requestValidator");
const {
  getConvenios,
  getEstadoServicio,
  getCategorias,
  getTipoServicio,
  getDepartamentos,
  getAuxilios,
  getCategoriasGrupo,
} = require("../../../services/catalogos/parametrosGenerales/Generales.service.js");

const createLoader = (serviceMethod) => async (req, reply) => {
  try {
    const parametros = req.query;
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await serviceMethod(tenant.subdominio, parametros);
    reply.send(datos);
  } catch (error) {
    reply.status(error.statusCode || 500).send(error);
  }
};

module.exports = {
  loadConvenios: createLoader(getConvenios),
  loadEstadoServicio: createLoader(getEstadoServicio),
  loadCategorias: createLoader(getCategorias),
  loadTipoServicio: createLoader(getTipoServicio),
  loadDepartamentos: createLoader(getDepartamentos),
  loadAuxilios: createLoader(getAuxilios),
  loadCategoriasGrupo: createLoader(getCategoriasGrupo),
};
