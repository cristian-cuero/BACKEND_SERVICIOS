const { obtenerParentescos } = require("../../services/catalogos/parentesco.service");
const { validarTenant } = require("../../helpers/requestValidator");

async function getParentesco(req, reply) {
  try {
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await obtenerParentescos(tenant.subdominio, req.query);
    return reply.status(200).send(datos);
  } catch (error) {
    req.log.error({ err: error, tenant: req.tenant?.subdominio }, "Error consultando parentescos");
    return reply.status(400).send(error);
  }
}

module.exports = {
  getParentesco,
};
