const { obtenerIglesias } = require("../../services/catalogos/iglesias.service");
const { validarTenant } = require("../../helpers/requestValidator");

async function getIglesias(req, reply) {
  try {
    const parametros = req.query;
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await obtenerIglesias(tenant.subdominio, parametros);

    const datosFormateados = datos.map((item) => ({
      IDIGLESIA: item.idiglesia,
      IGLESIA: `${(item.iglesia || "").trim()} - ${(item.ciudad || "").trim()}`,
    }));

    reply.status(200).send(datosFormateados);
  } catch (error) {
    reply.status(400).send(error);
  }
}

module.exports = {
  getIglesias,
};
