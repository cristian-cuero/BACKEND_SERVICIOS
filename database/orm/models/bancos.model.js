const { DataTypes } = require("@cristian_cuero/firebird-orm");

function definirBancos(sequelize) {
  return sequelize.define(
    "Bancos",
    {
      codigo: {
        type: DataTypes.STRING(15),
        primaryKey: true,
        allowNull: false,
        field: "CODIGO",
      },
      banco: {
        type: DataTypes.STRING(200),
        allowNull: false,
        unique: true,
        field: "BANCO",
      },
      direccion: {
        type: DataTypes.STRING(150),
        allowNull: true,
        field: "DIRECCION",
      },
      telefono: {
        type: DataTypes.STRING(60),
        allowNull: true,
        field: "TELEFONO",
      },
      ciudad: {
        type: DataTypes.STRING(60),
        allowNull: true,
        field: "CIUDAD",
      },
      mail: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "MAIL",
      },
      web: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "WEB",
      },
      domiciliacion: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "DOMICILIACION",
      },
      codbandomiciliacion: {
        type: DataTypes.STRING(15),
        allowNull: false,
        defaultValue: "",
        field: "CODBANDOMICILIACION",
      },
    },
    {
      tableName: "TBLBANCOS",
      timestamps: false,
    }
  );
}

module.exports = definirBancos;
