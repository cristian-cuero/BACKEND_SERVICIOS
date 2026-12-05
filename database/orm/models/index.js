const definirParentesco = require("./parentesco.model");
const definirSedes = require("./sedes.model");

function registrarModelos(sequelize) {
  const Parentesco = definirParentesco(sequelize);
  const Sedes = definirSedes(sequelize);

  return {
    Parentesco,
    Sedes,
  };
}

module.exports = registrarModelos;
