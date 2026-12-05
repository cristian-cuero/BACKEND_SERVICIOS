const definirParentesco = require("./parentesco.model");
const definirSedes = require("./sedes.model");
const definirTipoServicio = require("./tiposervicio.model");

function registrarModelos(sequelize) {
  const Parentesco = definirParentesco(sequelize);
  const Sedes = definirSedes(sequelize);
  const TipoServicio = definirTipoServicio(sequelize);

  return {
    Parentesco,
    Sedes,
    TipoServicio,
  };
}

module.exports = registrarModelos;
