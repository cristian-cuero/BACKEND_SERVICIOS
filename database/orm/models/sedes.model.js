const { DataTypes } = require("@cristian_cuero/firebird-orm");

function definirSedes(sequelize) {
  return sequelize.define(
    "Sedes",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        field: "ID",
      },
      sede: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "SEDE",
      },
      direccion: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "DIRECCION",
      },
      telefono: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "TELEFONO",
      },
      codigo: {
        type: DataTypes.STRING(10),
        allowNull: false,
        defaultValue: "",
        field: "CODIGO",
      },
      recibointerno: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0,
        field: "RECIBOINTERNO",
      },
      prefijo: {
        type: DataTypes.STRING(3),
        allowNull: false,
        defaultValue: "",
        field: "PREFIJO",
      },
      tipo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "TIPO",
      },
      subcentrocosto: {
        type: DataTypes.STRING(5),
        allowNull: false,
        defaultValue: "",
        field: "SUBCENTROCOSTO",
      },
      idregional: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: "IDREGIONAL",
      },
      disponibilidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        field: "DISPONIBILIDAD",
      },
      iddepartamento: {
        type: DataTypes.STRING(10),
        allowNull: false,
        defaultValue: "11",
        field: "IDDEPARTAMENTO",
      },
      idmunicipio: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 152,
        field: "IDMUNICIPIO",
      },
      usuariomodif: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "",
        field: "USUARIOMODIF",
      },
      computador: {
        type: DataTypes.STRING(80),
        allowNull: false,
        defaultValue: "",
        field: "COMPUTADOR",
      },
      ip: {
        type: DataTypes.STRING(50),
        allowNull: false,
        defaultValue: "",
        field: "IP",
      },
      cc_factura: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        field: "CC_FACTURA",
      },
      cremacionurna: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        field: "CREMACIONURNA",
      },
      refmaster: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "REFMASTER",
      },
      generaordensalidacofres: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 1,
        field: "GENERAORDENSALIDACOFRES",
      },
      esbodega: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "ESBODEGA",
      },
      ubicacion: {
        type: DataTypes.STRING(40),
        allowNull: false,
        defaultValue: "",
        field: "UBICACION",
      },
      nromaximodemisas: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 99,
        field: "NROMAXIMODEMISAS",
      },
      trasladoautomatico: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "TRASLADOAUTOMATICO",
      },
      trasladosc: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "TRASLADOSC",
      },
      idordensc: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: "IDORDENSC",
      },
      estadoSede: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "ESTADOSEDE",
      },
    },
    {
      tableName: "TBLSEDES",
      timestamps: false,
    }
  );
}

module.exports = definirSedes;
