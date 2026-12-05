const iconv = require('iconv-lite');

/**
 * Decodifica una fila de la base de datos de forma segura.
 * Convierte buffers (bytes) a strings utilizando WIN1252.
 * Si encuentra bytes inválidos, los reemplaza en lugar de arrojar error.
 */
module.exports = {
  decodificarFila: (fila) => {
    if (!fila || typeof fila !== 'object') return fila;

    const filaDecodificada = { ...fila };

    for (const key in filaDecodificada) {
      if (Buffer.isBuffer(filaDecodificada[key])) {
        // 'win1252' es la codificación real de tus datos en Firebird
        // { add: 'replace' } reemplaza caracteres inválidos con '?'
        filaDecodificada[key] = iconv.decode(filaDecodificada[key], 'win1252', { add: 'replace' });
      }
    }

    return filaDecodificada;
  },

  // Versión para arrays de resultados
  decodificarResultados: (resultados) => {
    if (!Array.isArray(resultados)) return resultados;
    return resultados.map(fila => module.exports.decodificarFila(fila));
  }
};
