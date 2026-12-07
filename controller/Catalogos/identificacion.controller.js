const { validarTenant } = require("../../helpers/requestValidator");
const { obtenerTiposIdentificacion } = require("../../services/catalogos/tipoidentificacion.service");

const getIdentificacion = async (req, reply) => {
  
  try {
    const tenant  = req.tenant;

    if (!validarTenant(reply, tenant)) {
      return;
    }

   const datos = await obtenerTiposIdentificacion( tenant.subdominio) ;

   reply.send(datos);
  } catch (error) {

    reply.status(400).send(error)
  }
};


module.exports = {getIdentificacion}