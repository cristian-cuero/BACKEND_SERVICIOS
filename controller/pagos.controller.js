const { validarTenant } = require("../helpers/requestValidator");
const {
  getPagosServicios: getPagosServiciosService,
  getTipoPagos: getTipoPagosService,
} = require("../services/pagos.service");

async function loadPagosServicios(req, reply) {
  try {
    const { idscontrato } = req.params;
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const pagos = await getPagosServiciosService(tenant.subdominio, idscontrato);
    reply.send(pagos);
  } catch (error) {
    reply.status(error.statusCode || 500).send(error);
  }
}

async function loadTipopagos(req, reply) {
  try {
    const parametros = req.query;
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await getTipoPagosService(tenant.subdominio, parametros);
    reply.send(datos);
  } catch (error) {
    reply.status(error.statusCode || 500).send(error);
  }
}

module.exports = {
  loadPagosServicios,
  loadTipopagos,
};
