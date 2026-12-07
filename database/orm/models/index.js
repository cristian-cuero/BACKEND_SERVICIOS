const definirParentesco = require("./parentesco.model");
const definirSedes = require("./sedes.model");
const definirTipoServicio = require("./tiposervicio.model");
const definirIglesias = require("./iglesias.model");
const definirTipoIdentificacion = require("./tipoidentificacion.model");
const definirDepartamentos = require("./departamentos.model");
const definirCiudad = require("./municipios.model");
const definirCategorias = require("./categorias.model");
const definirConvenios = require("./convenios.model");
const definirEstadoServicio = require("./estadosservicio.model");
const definirAuxilios = require("./auxilios.model");
const definirCategoriasGrupo = require("./categoriasgrupo.model");
const definirEjercito = require("./ejercito.model");
const definirCementerios = require("./cementerios.model");
const definirCarrozas = require("./carrozas.model");
const definirBancos = require("./bancos.model");
const definirTipoPago = require("./tipopago.model");

function registrarModelos(sequelize) {
  const Parentesco = definirParentesco(sequelize);
  const Sedes = definirSedes(sequelize);
  const TipoServicio = definirTipoServicio(sequelize);
  const Iglesias = definirIglesias(sequelize);
  const tipoidentificacion = definirTipoIdentificacion(sequelize);
  const Departamentos = definirDepartamentos(sequelize);
  const Ciudad = definirCiudad(sequelize);
  const Categorias = definirCategorias(sequelize);
  const Convenios = definirConvenios(sequelize);
  const EstadoServicio = definirEstadoServicio(sequelize);
  const Auxilios = definirAuxilios(sequelize);
  const CategoriasGrupo = definirCategoriasGrupo(sequelize);
  const Ejercito = definirEjercito(sequelize);
  const Cementerios = definirCementerios(sequelize);
  const Carrozas = definirCarrozas(sequelize);
  const Bancos = definirBancos(sequelize);
  const TipoPago = definirTipoPago(sequelize);

  return {
    sequelize,
    Parentesco,
    Sedes,
    TipoServicio,
    Iglesias,
    tipoidentificacion,
    Departamentos,
    Ciudad,
    Categorias,
    Convenios,
    EstadoServicio,
    Auxilios,
    CategoriasGrupo,
    Ejercito,
    Cementerios,
    Carrozas,
    Bancos,
    TipoPago,
  };
}

module.exports = registrarModelos;
