/**
 * Valida los filtros recibidos usando los atributos definidos en el modelo
 * de FirebirdORM y construye el objeto where con nombres lógicos.
 *
 * Acepta tanto el nombre del atributo (ej. idparentesco) como el nombre
 * físico de la columna (ej. IDPARENTESCO).
 *
 * @param {object} parametros Filtros recibidos desde la solicitud.
 * @param {Function} modelo Modelo registrado en FirebirdORM.
 * @returns {object} Filtros normalizados a nombres de atributos del modelo.
 * @throws {Error} Cuando se recibe un filtro no definido en el modelo.
 */
function construirFiltros(parametros = {}, modelo) {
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

  const atributos = modelo?.attributes;

  if (!atributos || typeof atributos !== "object" || Array.isArray(atributos)) {
    throw new Error("No se pudieron obtener los atributos del modelo para validar la consulta.");
  }

  const atributosPermitidos = new Map();

  for (const [nombreAtributo, definicion] of Object.entries(atributos)) {
    atributosPermitidos.set(nombreAtributo.toUpperCase(), nombreAtributo);

    const nombreColumna = definicion?.field;
    if (typeof nombreColumna === "string" && nombreColumna.trim()) {
      atributosPermitidos.set(nombreColumna.toUpperCase(), nombreAtributo);
    }
  }

  const where = {};

  for (const [campo, valor] of Object.entries(parametros)) {
    const atributo = atributosPermitidos.get(campo.toUpperCase());

    if (!atributo) {
      const error = new Error(
        `Consulta inválida: el filtro "${campo}" no corresponde a ningún atributo del modelo.`
      );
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
