const { decodificarResultados } = require("../../../helpers/dbDecoder");
const { ejecutarConsulta } = require("../../PoolConsulta");

// ============ CONSULTAS EXISTENTES ============

// Cargar órdenes entre dos fechas
const loadFallecidos = async (db, desde, hasta) => {
  const fallecidos = await ejecutarConsulta(
    db,
    "SELECT * FROM P_CARGARORDENES(?, ?)",
    [desde, hasta]
  );

  return decodificarResultados(fallecidos);
};

// Consultar fallecido por parámetro
const loadFallecidosByParam = async (db, dato, parametro) => {
  const fallecido = await ejecutarConsulta(
    db,
    "SELECT * FROM SP_CONSULTAR_FALLECIDO(?, ?)",
    [dato, parametro]
  );
  return decodificarResultados(fallecido);
};

// Consultar prestación
const loadPrestacionQuery = async (db, dato) => {
  const prestacion = await ejecutarConsulta(
    db,
    "SELECT * FROM SP_CONSULTAR_PRESTACION(?)",
    [dato]
  );
  return decodificarResultados(prestacion);
};

module.exports = {
  loadFallecidos,
  loadFallecidosByParam,
  loadPrestacionQuery,
};