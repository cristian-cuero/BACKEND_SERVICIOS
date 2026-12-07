const { DataTypes } = require("@cristian_cuero/firebird-orm");

function definirAuxilios(sequelize) {
  return sequelize.define(
    "Auxilios",
    {
      id: {
        type: DataTypes.STRING(10),
        primaryKey: true,
        allowNull: false,
        field: "ID",
      },
      auxilio: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true,
        defaultValue: "",
        field: "AUXILIO",
      },
      estado: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "ESTADO",
      },
      isauxilio: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "ISAUXILIO",
      },
      aplicacrm: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "APLICACRM",
      },
    },
    {
      tableName: "TBLAUXILIOSF",
      timestamps: false,
    }
  );
}

module.exports = definirAuxilios;
