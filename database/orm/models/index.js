const definirParentesco = require("./parentesco.model");

function registrarModelos(sequelize) {
  const Parentesco = definirParentesco(sequelize);

  return {
    Parentesco,
    queryableFields: definirParentesco.queryableFields,
  };
}

module.exports = registrarModelos;
