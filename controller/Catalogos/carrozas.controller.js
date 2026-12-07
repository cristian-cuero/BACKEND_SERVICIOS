const { validarTenant } = require("../../helpers/requestValidator");
const { getCarrozas: getCarrozasService } = require("../../services/catalogos/carrozas.service");

async function getCarrozas(req, reply) {
  try {
    const parametros = req.query;
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await getCarrozasService(tenant.subdominio, parametros);
    reply.status(200).send(datos);
  } catch (error) {
    reply.status(error.statusCode || 500).send(error);
  }
}

module.exports = { getCarrozas };
