
const { DataTypes } = require("@cristian_cuero/firebird-orm");

module.exports = (sequelize) => {
  return sequelize.define(
    "TipoIdentificacion",
    {
      idtipoidentificacion: {
        type: DataTypes.STRING(10),
        primaryKey: true,
        allowNull: false,
        field: "IDTIPOIDENTIFICACION",
      },
      identificacion: {
        type: DataTypes.STRING(10),
        allowNull: false,
        unique: true,
        field: "IDENTIFICACION",
      },
      descripcion: {
        type: DataTypes.STRING(60),
        allowNull: false,
        field: "DESCRIPCION",
      },
      mostrar: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "MOSTRAR",
      },
      minimo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "MINIMO",
      },
      maximo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "MAXIMO",
      },
      nPermitido: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "NOPERMITIDO",
      },
      horaDeBloqueo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 8,
        field: "HORADEBLOQUEO",
      },
    },
    {
      tableName: "TBLTIPOIDENTIFICACION",
      timestamps: false,
      freezeTableName: true,
    }
  );
};
