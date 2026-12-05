const { DataTypes } = require("@cristian_cuero/firebird-orm");

// Metadata de consulta: se mantiene junto a la definición del modelo,
// sin depender de propiedades personalizadas en el objeto del ORM.
const queryableFields = ["idparentesco", "parentesco"];

function definirParentesco(sequelize) {
  const Parentesco = sequelize.define(
    "Parentesco",
    {
      idparentesco: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        field: "IDPARENTESCO",
      },
      parentesco: {
        type: DataTypes.STRING(80),
        allowNull: false,
        unique: true,
        field: "PARENTESCO",
      },
      linea: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "LINEA",
      },
      edadlimite: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "EDADLIMITE",
      },
      cambiarpor: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: "CAMBIARPOR",
      },
    },
    {
      tableName: "TBLPARENTESCO",
      timestamps: false,
    }
  );

  // CAMBIARPOR referencia IDPARENTESCO en la misma tabla.
  // La asociación queda registrada; no se usa eager loading todavía porque
  // la versión 0.1.0 del ORM no genera alias SQL para self-joins.
  Parentesco.belongsTo(Parentesco, {
    foreignKey: "CAMBIARPOR",
    targetKey: "IDPARENTESCO",
    as: "parentescoDestino",
  });

  Parentesco.hasMany(Parentesco, {
    foreignKey: "CAMBIARPOR",
    sourceKey: "IDPARENTESCO",
    as: "parentescosRelacionados",
  });

  return Parentesco;
}

definirParentesco.queryableFields = queryableFields;

module.exports = definirParentesco;
