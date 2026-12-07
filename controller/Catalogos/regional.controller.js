
const { validarTenant } = require("../../helpers/requestValidator");
const { obtenerDepartamentos, obtenerCiudades } = require("../../services/catalogos/regional.service");

const getDepartamento = async (req, reply) => {
  try {
    const parametros = req.query;
    const tenant = req.tenant; // Obtener tenant del request

    if (!validarTenant(reply, tenant)) {
      return;
    }
    const datos = await obtenerDepartamentos(tenant.subdominio, parametros);

    reply.send(datos);
  } catch (error) {
    reply.status(400).send(error);
  }
};


const getCiudad = async (req, reply) => {
  try {
    const parametros = req.query;
    const tenant = req.tenant; // Obtener tenant del request

    if (!validarTenant(reply, tenant)) {
      return;
    }

    const datos = await obtenerCiudades(tenant.subdominio, parametros);

    reply.status(200).send(datos)

  } catch (error) {
    reply.status(400).send(error);
  }
};

module.exports = {
  getDepartamento,
  getCiudad
};
