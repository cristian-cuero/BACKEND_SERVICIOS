// helpers/validarOrden.js

/**
 * Helper para validar las reglas de negocio de la Orden de Servicio / Fallecido.
 * Migrado desde la lógica original de VB6.0.
 * Usa nombres de campos ESTÁNDAR (Columnas Firebird / Schema actualizado).
 */

/**
 * Valida campos comunes requeridos siempre.
 */
function validarComunes(datos, errores) {
  if (!datos.IDFALLECIDO || String(datos.IDFALLECIDO).trim() === "") {
    errores.push("La Identificación del Fallecido es Obligatoria");
  }
  if (!datos.CEDULAAFIL || String(datos.CEDULAAFIL).trim() === "") {
    errores.push("La Identificación del Contratante es Obligatoria");
  }
  if (!datos.DESTINOFINAL || String(datos.DESTINOFINAL).trim() === "") {
    errores.push("Debe Seleccionar el Destino Final");
  }
  if (!datos.IDCEMENTERIO || String(datos.IDCEMENTERIO).trim() === "") {
    errores.push("Debe Seleccionar el Cementerio");
  }
}

/**
 * Valida lógica condicional para Mascotas.
 * Categoría viene en IDCATEGORIA (o CmbCategoria si se mantiene alias), Raza en IDRAZA, Especie en IDESPECIE/TALLA
 * Asumimos que el frontend envía IDCATEGORIA con el nombre o ID.
 */
function validarMascotas(datos, errores) {
  const categoria = datos.IDCATEGORIA || datos.CmbCategoria;
  if (categoria === "Mascotas" || String(categoria).toLowerCase() === "mascotas") {
    const raza = datos.IDRAZA || datos.CmbRaza;
    const especie = datos.TALLA || datos.IDESPECIE || datos.CmbEspecie; // CmbEspecie era array en VB6
    if (!raza || String(raza).trim() === "" || !especie || String(especie).trim() === "") {
      errores.push("Seleccione La Raza y Especie para Mascotas");
    }
  }
}

/**
 * Valida formato de email.
 */
function validarEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Valida fechas (integridad temporal).
 * Campos estándar: SFECHA (Fecha Servicio), FECHAVELACION, DIASEPELIO, HORAREPORTE, HORAVELACION, HORA_SEPELIO
 */
function validarFechas(datos, errores) {
  try {
    // Parsear fechas de forma segura (acepta ISO string o Date)
    const parseDate = (val) => {
      if (!val) return null;
      const d = new Date(val);
      return isNaN(d.getTime()) ? null : d;
    };

    const parseTime = (val) => {
      if (!val) return null;
      // Si viene como "HH:mm:ss" o "HH:mm", lo parseamos sobre una fecha base
      const d = new Date(`1970-01-01T${val}`);
      return isNaN(d.getTime()) ? null : d;
    };

    const fechaServicio = parseDate(datos.SFECHA);
    const fechaVelacion = parseDate(datos.FECHAVELACION);
    const fechaSepelio = parseDate(datos.DIASEPELIO);

    const horaReporte = parseTime(datos.HORAREPORTE);
    const horaVelacion = parseTime(datos.HORAVELACION);
    const horaSepelio = parseTime(datos.HORA_SEPELIO);

    // 1. La fecha de velación no puede ser menor que la fecha de servicio
    if (fechaVelacion && fechaServicio && fechaVelacion < fechaServicio) {
      errores.push("La Fecha De Velación No Puede Ser Menor Que La Fecha De Servicio");
    }

    // 2. La fecha de velación no puede ser superior a la fecha de las exequias (sepelio)
    if (fechaVelacion && fechaSepelio && fechaVelacion > fechaSepelio) {
      errores.push("La Fecha De Velación No Puede Ser Superior A La Fecha De Las Exequias");
    }

    // 3. La hora de inicio de velación no puede ser inferior a la hora del reporte del servicio
    // Solo si es el mismo día (fechaVelacion === fechaServicio)
    if (horaVelacion && horaReporte && fechaVelacion && fechaServicio &&
        fechaVelacion.getTime() === fechaServicio.getTime() && horaVelacion < horaReporte) {
      errores.push("La Hora De Inicio De Velación No Puede Ser Inferior A La Hora Del Reporte Del Servicio");
    }

    // 4. La hora de inicio de velación no puede ser superior a la hora de sepelio
    // Solo si es el mismo día (fechaVelacion === fechaSepelio)
    if (horaVelacion && horaSepelio && fechaVelacion && fechaSepelio &&
        fechaVelacion.getTime() === fechaSepelio.getTime() && horaVelacion > horaSepelio) {
      errores.push("La Hora De Inicio De Velación No Puede Ser Superior A La Hora De Sepelio");
    }

  } catch (e) {
    console.warn("Error validando fechas:", e.message);
  }
}

/**
 * Función principal de validación.
 * @param {Object} datos - Objeto con los datos del request (ya con nombres estándar).
 * @param {boolean} esNuevo - True si es creación (SNuevo), False si es edición (SEditar).
 * @returns {string[]} - Array de mensajes de error. Vacío si todo está bien.
 */
function validarOrden(datos, esNuevo) {
  const errores = [];

  // 1. Validaciones Comunes
  validarComunes(datos, errores);

  // 2. Lógica Condicional (Mascotas)
  validarMascotas(datos, errores);

  // 3. Validaciones específicas según estado
  if (esNuevo) {
    // MARCAPASO (Debe ser '0' o '1')
    const marcaPaso = datos.MARCAPASO;
    if (marcaPaso === undefined || marcaPaso === null || (marcaPaso !== "0" && marcaPaso !== "1")) {
      errores.push("Debes Indicar Si Tiene MarcaPaso (Si/No)");
    }

    // COVID (Debe ser '0' o '1')
    const covid = datos.COVID;
    if (covid === undefined || covid === null || (covid !== "0" && covid !== "1")) {
      errores.push("Debes Indicar Características Covid-19");
    }

    // Otros campos requeridos para nuevo
    if (!datos.VELACION) errores.push("Debe Asignar la Respectiva Sala de Velación");
    if (!datos.IDCATEGORIA) errores.push("Debe Seleccionar la Categoria del Servicio");
    if (!datos.IDTIPOSERVICIO) errores.push("Debe Seleccionar el Tipo de Servicio");

    // Email
    if (!datos.MAILAFIL || !validarEmail(datos.MAILAFIL)) {
      errores.push("La Dirección de Correo del Contratante no es Válida");
    }

    // Lista exhaustiva de campos obligatorios para Nuevo (Nombres Estándar)
    const camposObligatoriosNuevo = [
   , 'CONTRATISTA', 'IDCEMENTERIO', 'IDCEMENTERIO', // IDCEMENTERIO repetido a propósito en original? Usamos IDCEMENTERIO
      'IDSALA1', , 'CONTRATISTA', // TextNombrePresta -> CONTRATISTA?
      'IDASESORCOORDINA', 'SERVICIOPOR' , 'SOAT'
    ];

    // Nota: En el schema original tenías CmbSede, CmbSede2, etc.
    // Aquí validamos los que son críticos para el INSERT real.
    // Si faltan IDs de catálogos, el INSERT fallará por FK.

    camposObligatoriosNuevo.forEach(campo => {
      if (!datos[campo] && datos[campo] !== 0) { // Permitir 0 como valor válido
        errores.push(`Campo requerido faltante: ${campo}`);
      }
    });

    // Validación de Fechas (Integridad Temporal)
    validarFechas(datos, errores);

  } else {
    // Validaciones mínimas Edición (SEditar)
    const camposObligatoriosEdicion = [
      'IDSCONTRATO', 'IDASESORCOORDINA', 'SERVICIOPOR', 'SOAT'
    ];

    camposObligatoriosEdicion.forEach(campo => {
      if (!datos[campo] && datos[campo] !== 0) {
        errores.push(`Campo requerido para edición faltante: ${campo}`);
      }
    });
  }

  // 4. Fiador
  if (datos.IDFIADOR && String(datos.IDFIADOR) !== "-1") {
    // Si IDFIADOR viene distinto a -1, validamos que tenga datos (aunque el helper lo arma como ID + "F")
    // La validación original era: Si CheckFiador = 1, requiere txtIDFiador.
    // Aquí asumimos que si IDFIADOR no es -1, ya es válido.
  } else if (datos.CheckFiador === 1 || datos.CheckFiador === true) {
    // Si viene flag CheckFiador viejo, validamos
    if (!datos.txtIDFiador || String(datos.txtIDFiador).trim() === "") {
      errores.push("Ingrese Todos Los Campos Requeridos del Fiador");
    }
  }

  return errores;
}

module.exports = { validarOrden };