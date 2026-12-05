const definirParentesco = require("./parentesco.model");

function registrarModelos(sequelize) {
  const Parentesco = definirParentesco(sequelize);

  return {
    Parentesco,
  };
}

module.exports = registrarModelos;
