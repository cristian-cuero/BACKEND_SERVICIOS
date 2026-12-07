const { validarTenant } = require("../../helpers/requestValidator");
const { getEjercito: getEjercitoService } = require("../../services/catalogos/ejercito.service");

async function getEjercito(req, reply) {
  try {
    const parametros = req.query;
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await getEjercitoService(tenant.subdominio, parametros);
    reply.status(200).send(datos);
  } catch (error) {
    reply.status(error.statusCode || 500).send(error);
  }
}

module.exports = {
  getEjercito,
};
