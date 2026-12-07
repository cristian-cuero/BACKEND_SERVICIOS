/**
 * La creación de órdenes se reconstruirá desde cero sobre FirebirdORM.
 * El endpoint permanece registrado, pero no ejecuta la implementación anterior.
 */
const crearOrden = async () => {
  const error = new Error("La creación de órdenes está pendiente de reconstrucción.");
  error.status = 501;
  throw error;
};

module.exports = { crearOrden };
