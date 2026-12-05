// services/ordenServicio.service.js
// Capa de Lógica de Negocio - Orquesta validaciones, helpers y repositorios

const { insertarOrdenServicio, generarIdContrato } = require("../database/repositories/OrdenServicio/ordenServicio.repositories");
const { loadFallecidosByParam } = require("../database/repositories/Fallecidos/fallecidos.repositories");
const { validarOrden } = require("../helpers/validarOrden");
const { preprocesarOrden } = require("../helpers/preprocesarOrden");

/**
 * Crea una nueva orden de servicio
 * @param {Object} tenant - Objeto tenant con subdominio y username
 * @param {Object} datosOrden - Datos crudos del request body
 * @returns {Promise<Object>} Resultado de la inserción
 */
const crearOrden = async (tenant, datosOrden) => {
  // 1. Validaciones de negocio
  const errores = validarOrden(datosOrden, datosOrden.SNuevo);
  if (errores.length > 0) {
    const error = new Error("Errores de validación");
    error.status = 400;
    error.errores = errores;
    throw error;
  }

  // 1.1 Validar duplicidad de fallecido (si es nuevo)
  if (datosOrden.SNuevo) {
    const fallecidoExistente = await loadFallecidosByParam(tenant.subdominio, datosOrden.IDFALLECIDO, 'CEDULA'); // Llamar a la función loadFallecidosByParam con el pool dinámico
    if (fallecidoExistente && fallecidoExistente.length > 0) {
      const error = new Error("El fallecido ya tiene una orden registrada");
      error.status = 409;
      throw error;
    }
  }

  // 2. Lógica de negocio: Generar ID Contrato si es nuevo y no viene
  let idContrato = datosOrden.idContrato || datosOrden.txtsNoContrato;
  if (datosOrden.SNuevo && !idContrato) {
    idContrato = await generarIdContrato(tenant.subdominio);
  }
  
  // 3. Preprocesar datos (mapeo a columnas Firebird + formateos)

  const datosProcesados = preprocesarOrden({
    ...datosOrden,
    IDSCONTRATO: idContrato,
    USUARIOCREACION: tenant.username,
    USUARIOMODIF: tenant.username,
  });


  // 4. Persistencia transaccional
  return await insertarOrdenServicio(tenant.subdominio, datosProcesados);
};

module.exports = { crearOrden };