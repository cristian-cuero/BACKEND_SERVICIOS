const ordenFallecidoSchema = {
  body: {
    type: 'object',
    // Campos mínimos requeridos para cualquier operación (Nuevo o Editar)
    required: [
      'IDFALLECIDO',       // Antes: txtsIdentificacion
      'CEDULAAFIL',        // Antes: txtCedulaAfil
      'DESTINOFINAL',      // Antes: ComboDestinoF
      'IDCEMENTERIO'       // Antes: CmbCementerio
    ],
    properties: {
      // Identificación y básicos
      IDSCONTRATO: { type: 'string' },
      CONTRATISTA: { type: 'string' },
      CEDULAAFIL: { type: 'string', minLength: 1 },
      NITEMPRESAAFIL: { type: 'string' },
      EMPRESAAFIL: { type: 'string' },
      TELEFONOAFIL: { type: 'string' },
      AFILIACION: { type: 'string', format: 'date' },
      PARENTESCO: { type: 'string' },

      // Destino y detalles
      DESTINOFINAL: { type: 'string', minLength: 1 },
      MOTIVOMUERTE: { type: 'string' },
      ESTADO: { type: 'string' },
      VALRETORNO: { type: 'number' },
      GRADO: { type: 'string' },
      AUTORIZADOPOR: { type: 'string' },
      EXTAUTORIZADOPOR: { type: 'string' },
      HORAAUTORIZADOPOR: { type: 'string' },
      BONIFICA: { type: 'string' },
      REPORTADOPOR: { type: 'string' },
      INVITAN: { type: 'string' },
      CIUDADCEMENTERIO: { type: 'string' },

      // IDs de entidades (Ya resueltos desde el frontend)
      IDSALA1: { type: ['string', 'integer'] },
      IDCARROZA: { type: ['string', 'integer'] },
      IDCEMENTERIO: { type: ['string', 'integer'], minimum: 1 },
      IDIGLESIA: { type: ['string', 'integer'] },
      IGLESIA: { type: 'string' },

      // Ubicaciones
      DEPARTAMENTOFALLECIDO: { type: 'string' },
      CIUDADFALLECIDO: { type: 'string' },
      LUGAREXPEDICIONCED: { type: 'string' },
      HORAREPORTE: { type: 'string' },
      HORAVELACION: { type: 'string' },
      FECHAVELACION: { type: 'string', format: 'date' },

      // Flags
      SINCOFRE: { type: 'integer', enum: [0, 1] },
      SINURNA: { type: 'integer', enum: [0, 1] },
      SINTRIANGULO: { type: 'integer', enum: [0, 1] },
      RAMOCORTESIA: { type: 'integer', enum: [0, 1] },
      IDENTIFICACIONPROVEEDOR: { type: 'integer' },
      IDFIADOR: { type: 'string' },

      // Datos Fallecido
      SFECHA: { type: 'string', format: 'date' },
      IDFALLECIDO: { type: 'string', minLength: 1 },
      NOMBRE: { type: 'string', minLength: 1 },
      APELLIDOS: { type: 'string', minLength: 1 },
      ESTADO_CIVIL: { type: 'string' },
      CONYUGE: { type: 'string' },
      MADRE: { type: 'string' },
      PADRE: { type: 'string' },
      OCUPACION: { type: 'string' },
      DIRECCION: { type: 'string' },
      TELEFONO: { type: 'string' },
      VELACION: { type: 'string' },
      LUGAR_MUERTE: { type: 'string' },
      HORA_MUERTE: { type: 'string' },
      DIASEPELIO: { type: 'string', format: 'date' },
      LUGAR_NACIMIENTO: { type: 'string' },
      TIEMPO_PERMANENCIA: { type: 'string' },
      MEDICO: { type: 'string' },
      HORA_SEPELIO: { type: 'string' },
      SEXO: { type: 'string', enum: ['M', 'F'] },
      NOHIJOS: { type: 'integer' },
      FECHANACIMIENTO: { type: 'string', format: 'date' },
      FECHANACIMIENTOT: { type: 'string' },
      DIRECCIONAFIL: { type: 'string' },
      FECHAMUERTE: { type: 'string', format: 'date' },
      CAUSAMUERTE: { type: 'string' },
      DIRVELACION: { type: 'string' },
      TIPO: { type: 'string', enum: ['AfiliadoCD', 'AfiliadoSD', 'PARTICULAR', 'Convenio'] },

      // Documentos
      FECHADIGITAREGISTRO: { type: 'string', format: 'date' },
      REGISTRO: { type: 'string' },
      NOTARIA: { type: 'string' },
      NROCERTIFICADO: { type: 'string' },
      LIC_INHUMACION: { type: 'string' },
      FECHAREGISTRO: { type: 'string', format: 'date' },

      // Suministrados
      IDSUMINISTRADO: { type: 'string' },
      NOMSUMINISTRADO: { type: 'string' },
      DIRSUMINISTRADO: { type: 'string' },
      TELSUMINISTRADO: { type: 'string' },
      EMPSUMINISTRADO: { type: 'string' },
      TELEMPSUMINISTRADO: { type: 'string' },

      // Detalles adicionales
      PRESERVACION: { type: 'string' },
      OBSERVACIONES: { type: 'string' },
      ANULADA: { type: 'integer', enum: [0, 1] },
      MARCAPASO: { type: 'string', enum: ['0', '1'] },
      COVID: { type: 'string', enum: ['0', '1'] },
      LLEGADASERVICIO: { type: 'string' },
      LLEGADASERVICIOOTRO: { type: 'string' },
      CARTACONFORMIDAD: { type: 'integer', enum: [0, 1] },
      MAILAFIL: { type: 'string', format: 'email' },
      OBSERVACIONES2: { type: 'string' },
      PAZYSALVO: { type: ['string', 'null'] },
      FECHAEXPEDICION: { type: 'string', format: 'date' },
      SOAT: { type: 'string', enum: ['SI', 'NO', 'MD', 'CR', 'FY', 'A'] },
      IDENTIDAD: { type: ['integer', 'null'] },
      SERVICIOCOORSERPARK: { type: 'string' },
      IDCATEGORIA: { type: ['integer', 'null'] },
      IDTIPOSERVICIO: { type: ['string', 'integer'] },
      TIPOPLAN: { type: 'string' },
      IDCOFRE: { type: ['integer', 'null'] },
      IDPLAN: { type: ['integer', 'null'] },
      CONTADO: { type: 'number' },
      ABONO: { type: 'number' },

      // Asesores
      SERVICIOPOR: { type: ['string', 'integer'] },
      IDASESORCOORDINA: { type: ['string', 'integer'] },
      IDTRASLADOSEPELIO: { type: ['string', 'integer'] },
      IDSALAATENDIDAPOR: { type: ['string', 'integer'] },
      IDASESORAPOYO: { type: ['string', 'integer'] },
      USUARIOMODIF: { type: 'string' },

      // Mascotas
      IDRAZA: { type: ['string', 'integer', 'null'] },
      PESO: { type: 'number' },
      TAMANO: { type: 'string' },
      COLOR: { type: 'string' },
      TALLA: { type: 'string' },

      // Estado
      SNuevo: { type: 'boolean' },
      SEditar: { type: 'boolean' }
    }
  }
};

module.exports = { ordenFallecidoSchema };