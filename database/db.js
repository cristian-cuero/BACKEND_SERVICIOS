const pool = require("./config");

const dbConnections = async () => {
  return new Promise((resolve, reject) => {
    pool.get((err, db) => {
      if (err) {
        return reject(err);
      }

      db.detach();
      console.log("✅ Conexión exitosa a la base de datos");
      resolve();
    });
  });
};

function finalizarTransaccion(transaction, db, errorFlag, resolve, reject, insertedIds) {
  if (errorFlag) {
    transaction.rollback(() => {
      db.detach();
      reject(new Error("Error en la transacción, cambios revertidos"));
    });
  } else {
    transaction.commit((err) => {
      db.detach();
      if (err) return reject(err);
      resolve(insertedIds);
    });
  }
}

module.exports = {
  dbConnections,
  finalizarTransaccion,
};
