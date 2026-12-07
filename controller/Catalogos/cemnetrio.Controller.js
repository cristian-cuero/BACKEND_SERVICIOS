const { validarTenant } = require("../../helpers/requestValidator");
const {
  getCementerios: getCementeriosService,
  getCiudadesCementerio: getCiudadesCementerioService,
} = require("../../services/catalogos/cementerios.service");

const getCementerios = async (req, reply) => {
  try {
    const parametros = req.query;
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await getCementeriosService(tenant.subdominio, parametros);
    reply.status(200).send(datos);
  } catch (error) {
    reply.status(error.statusCode || 500).send(error);
  }
};

const getCiudadesCementerio = async (req, reply) => {
  try {
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await getCiudadesCementerioService(tenant.subdominio);
    reply.status(200).send(datos);
  } catch (error) {
    reply.status(error.statusCode || 500).send(error);
  }
};

module.exports = { getCementerios, getCiudadesCementerio };
