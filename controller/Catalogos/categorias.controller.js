const { getCategorias: obtenerCategorias } = require("../../services/catalogos/parametrosGenerales/Generales.service");
const { validarTenant } = require("../../helpers/requestValidator");

async function getCategorias(req, reply) {
  try {
    const parametros = req.query;
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }
    const datos = await obtenerCategorias(tenant.subdominio, parametros);

    reply.status(200).send(datos);
  } catch (error) {
    reply.status(400).send(error);
  }
}

module.exports = {
  getCategorias,
};