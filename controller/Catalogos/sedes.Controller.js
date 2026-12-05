const { obtenerSedes } = require("../../services/catalogos/sedes.service");
const { validarTenant } = require("../../helpers/requestValidator");

async function getSedes(req, reply) {
  try {
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const sedes = await obtenerSedes(tenant.subdominio, req.query);
    return reply.status(200).send(sedes);
  } catch (error) {
    req.log.error(
      { err: error, tenant: req.tenant?.subdominio },
      "Error consultando sedes"
    );
    return reply.status(error.statusCode || 400).send(error);
  }
}

module.exports = {
  getSedes,
};
