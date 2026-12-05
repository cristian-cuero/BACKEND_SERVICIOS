const { obtenerAsesores } = require("../../services/catalogos/asesores.service");
const { validarTenant } = require("../../helpers/requestValidator");

async function getAsesores(req, reply) {
  try {
    const parametros = req.query;
    const tenant = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await obtenerAsesores(tenant.subdominio, parametros);

    const datosFormateados = datos.map((item) => {
      const apellidos = item.APELLIDOS || item.apellidos || "";
      const nombres = item.NOMBRES || item.nombres || "";

      return {
        IDPERSONA: item.IDPERSONA || item.idpersona || null,
        NOMBRE_COMPLETO: `${apellidos.trim()} ${nombres.trim()}`,
      };
    });

    reply.status(200).send(datosFormateados);
  } catch (error) {
    reply.status(400).send(error);
  }
}

module.exports = {
  getAsesores,
};
