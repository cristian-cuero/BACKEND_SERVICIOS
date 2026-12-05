const { getPool } = require("../../FirebirdPoolFactory");
const Firebird = require("node-firebird");
const { procesos } = require("../../../helpers/procesos");

/**
 * Genera el siguiente ID de contrato ejecutando el SP P_GEN_IDSCONTRATO
 * en la base de datos correspondiente al subdominio (multi-tenant).
 */
const generarIdContrato = async (subdominio) => {
  const pool = await getPool(subdominio);
  const dbConn = await new Promise((resolve, reject) => {
    pool.get((err, conn) => (err ? reject(err) : resolve(conn)));
  });

  try {
    const rs = await new Promise((resolve, reject) => {
      dbConn.query("SELECT * FROM P_GEN_IDSCONTRATO", (err, result) => {
        dbConn.detach();
        err ? reject(err) : resolve(result);
      });
    });

    const nextId = rs[0]?.ID || rs[0]?.id || 1;
    return "PA" + String(nextId).padStart(6, "0");
  } catch (err) {
    throw new Error(`Error generando ID Contrato: ${err.message}`);
  }
};

const insertarOrdenServicio = async (subdominio, datosOrden) => {
  const pool = await getPool(subdominio);

  return new Promise((resolve, reject) => {
    pool.get((err, dbConn) => {
      if (err) return reject(err);

      dbConn.transaction(
        Firebird.ISOLATION_READ_COMMITTED,
        async (err, transaction) => {
          if (err) {
            dbConn.detach();
            return reject(err);
          }

          try {
            const columnas = [];
            const placeholders = [];
            const valores = [];

            // Construcción dinámica basada en los datos ya procesados (claves = columnas FB)
            for (const [key, val] of Object.entries(datosOrden)) {
              if (val === undefined) continue; // solo se omite lo que no se envió
              columnas.push(key);
              placeholders.push("?");
              valores.push(val); // null se envía como NULL real
            }

            if (columnas.length === 0) {
              throw new Error(
                "No se encontraron campos válidos para insertar.",
              );
            }
            console.log('placeholders :>> ', valores, columnas, placeholders);
            const sql = `INSERT INTO TBLFALLECIDO (${columnas.join(", ")}) VALUES (${placeholders.join(", ")})`;
            // console.log('sql :>> ', sql);
            await queryAsync(transaction, sql, valores);

            // Bitácora (usando el helper que creamos)
            await procesos(
              "Se creo un Nueva Orden de Servicio",
              "Orden de Servicio",
              "Orden No " + (datosOrden.txtsNoContrato || "N/A"),
              "Fallecido: " + (datosOrden.txtsFallecido || "N/A"),
            );

            transaction.commit((err) => {
              dbConn.detach();
              if (err) return reject(err);
              resolve({ idContrato: datosOrden.txtsNoContrato, status: "OK" });
            });
          } catch (error) {
            transaction.rollback(() => {
              dbConn.detach();
              reject(error);
            });
          }
        },
      );
    });
  });
};

function queryAsync(transaction, sql, params = []) {
  return new Promise((resolve, reject) => {
    transaction.query(sql, params, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

module.exports = { insertarOrdenServicio, queryAsync, generarIdContrato };
