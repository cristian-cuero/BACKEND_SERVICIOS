// server.js (Fastify)
const Fastify = require("fastify");
const cors = require("@fastify/cors");
const { dbConnections } = require("../database/db");
const { loadDbCatalog } = require("../database/BdAfiliaciones");
const { closeAllTenantDatabases } = require("../database/orm/TenantDatabaseManager");
const ajvErrors = require("ajv-errors");

class Server {
  constructor() {
    this.app = Fastify({
      logger: true,
      ajv: {
        customOptions: {
          allErrors: true,
        },
        plugins: [ajvErrors],
      },
    });
    this.port = 8080;
    this.paths = require("../config/paths");

    this.middleware();
    this.routes();

    this.app.addHook("onClose", async () => {
      await closeAllTenantDatabases();
    });
  }

  async listen() {
    try {
      // La BD principal y el catálogo de tenants deben estar disponibles
      // antes de aceptar peticiones.
      await this.conectarDB();
      await this.app.listen({ port: this.port, host: "0.0.0.0" });
      console.log(`🚀 Fastify corriendo en http://localhost:${this.port}`);
    } catch (err) {
      this.app.log.error(err);
      process.exit(1);
    }
  }

  async conectarDB() {
    await dbConnections();
    await loadDbCatalog();
    console.log("✅ BD y catálogo cargados");
  }

  async middleware() {
    await this.app.register(cors, {
      origin: true,
    });
  }

  routes() {
    this.app.register(require("../routes/user.router"), {
      prefix: this.paths.usuarios,
    });
    this.app.register(require("../routes/service.router"), {
      prefix: this.paths.servicios,
    });
    this.app.register(require("../routes/pagos.router"), {
      prefix: this.paths.pagos,
    });
    this.app.register(require("../routes/catalogos/parentesco.router"), {
      prefix: this.paths.parentesco,
    });
    this.app.register(require("../routes/catalogos/sedes.router"), {
      prefix: this.paths.sede,
    });
    this.app.register(require("../routes/catalogos/cementerio.router"), {
      prefix: this.paths.cementerio,
    });
    this.app.register(require("../routes/catalogos/iglesias.router"), {
      prefix: this.paths.iglesias,
    });
    this.app.register(require("../routes/catalogos/categorias.router"), {
      prefix: this.paths.categorias,
    });
    this.app.register(require("../routes/catalogos/estadoServicio.router"), {
      prefix: this.paths.estadoServicio,
    });
    this.app.register(require("../routes/catalogos/tiposervicio.router"), {
      prefix: this.paths.tiposervicio,
    });
    this.app.register(require("../routes/catalogos/ejercito.router"), {
      prefix: this.paths.ejercito,
    });
    this.app.register(require("../routes/catalogos/carrozas.router"), {
      prefix: this.paths.carrozas,
    });
    this.app.register(require("../routes/catalogos/asesores.router"), {
      prefix: this.paths.asesores,
    });
    this.app.register(require("../routes/catalogos/banco.router"), {
      prefix: this.paths.banco,
    });
    this.app.register(require("../routes/catalogos/tipoidentificacion"), {
      prefix: this.paths.tipoidentificacion,
    });
    this.app.register(require("../routes/catalogos/regional.router"), {
      prefix: this.paths.regional,
    });
    this.app.register(require("../routes/catalogos/parametrosgenerales.router"), {
      prefix: this.paths.parametrosgenerales,
    });
  }
}

module.exports = Server;
