const { validarTenant } = require("../../helpers/requestValidator");
const { getBancos: getBancosService } = require("../../services/catalogos/bancos.service");

const getBancos = async (req, reply) => {
  try {
    const parametros = req.query;
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await getBancosService(tenant.subdominio, parametros);
    reply.status(200).send(datos);
  } catch (error) {
    reply.status(error.statusCode || 500).send(error);
  }
};

module.exports = { getBancos };
