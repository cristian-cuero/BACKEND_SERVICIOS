const definirParentesco = require("./parentesco.model");
const definirSedes = require("./sedes.model");
const definirTipoServicio = require("./tiposervicio.model");
const definirIglesias = require("./iglesias.model");

function registrarModelos(sequelize) {
  const Parentesco = definirParentesco(sequelize);
  const Sedes = definirSedes(sequelize);
  const TipoServicio = definirTipoServicio(sequelize);
  const Iglesias = definirIglesias(sequelize);

  return {
    sequelize,
    Parentesco,
    Sedes,
    TipoServicio,
    Iglesias,
  };
}

module.exports = registrarModelos;
