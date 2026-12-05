/**
 * Valida los filtros recibidos y construye el objeto where para FirebirdORM.
 *
 * @param {object} parametros Filtros recibidos desde la solicitud.
 * @param {string[]} filtrosPermitidos Nombres de filtros aceptados (en mayúsculas).
 * @returns {object} Filtros normalizados a nombres de atributos del modelo.
 * @throws {Error} Cuando se recibe un filtro no permitido o parámetros inválidos.
 */
function construirFiltros(parametros = {}, filtrosPermitidos = []) {
  if (
    parametros === null ||
    typeof parametros !== "object" ||
    Array.isArray(parametros)
  ) {
    const error = new Error("Consulta inválida: los filtros deben ser un objeto.");
    error.statusCode = 400;
    error.code = "INVALID_QUERY";
    throw error;
  }

  const permitidos = new Map(
    filtrosPermitidos.map((campo) => [campo.toUpperCase(), campo.toLowerCase()])
  );
  const where = {};

  for (const [campo, valor] of Object.entries(parametros)) {
    const atributo = permitidos.get(campo.toUpperCase());

    if (!atributo) {
      const error = new Error(`Consulta inválida: el filtro "${campo}" no está permitido.`);
      error.statusCode = 400;
      error.code = "INVALID_QUERY";
      throw error;
    }

    if (valor !== undefined && valor !== null) {
      where[atributo] = valor;
    }
  }

  return where;
}

module.exports = {
  construirFiltros,
};
