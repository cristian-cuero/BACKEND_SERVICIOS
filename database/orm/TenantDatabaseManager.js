const { Sequelize } = require("@cristian_cuero/firebird-orm");
const { DB_CATALOG, loadDbCatalog } = require("../BdAfiliaciones");
const registrarModelos = require("./models");

const tenantInstances = new Map();
const pendingInitializations = new Map();

const MAX_TENANT_INSTANCES = Math.max(
  1,
  Number.parseInt(process.env.TENANT_ORM_MAX_INSTANCES || "50", 10) || 50
);
const POOL_MAX = Math.max(
  1,
  Number.parseInt(process.env.TENANT_ORM_POOL_MAX || "3", 10) || 3
);

function normalizarTenant(subdominio) {
  if (typeof subdominio !== "string" || !subdominio.trim()) {
    throw new Error("Subdominio de tenant no válido");
  }

  return subdominio.trim().toLowerCase();
}

function buscarConfiguracionTenant(tenantKey) {
  for (const [subdominio, config] of DB_CATALOG.entries()) {
    if (String(subdominio).trim().toLowerCase() === tenantKey) {
      return config;
    }
  }

  return null;
}

async function obtenerConfiguracionTenant(tenantKey) {
  let config = buscarConfiguracionTenant(tenantKey);

  if (!config) {
    await loadDbCatalog(true);
    config = buscarConfiguracionTenant(tenantKey);
  }

  if (!config) {
    throw new Error(`No existe configuración de base de datos para el tenant: ${tenantKey}`);
  }

  return config;
}

async function getTenantModels(subdominio) {
  const tenantKey = normalizarTenant(subdominio);

  const cached = tenantInstances.get(tenantKey);
  if (cached) return cached.models;

  const pending = pendingInitializations.get(tenantKey);
  if (pending) return pending;

  if (tenantInstances.size + pendingInitializations.size >= MAX_TENANT_INSTANCES) {
    throw new Error(
      `Se alcanzó el límite de instancias ORM por proceso (${MAX_TENANT_INSTANCES}).`
    );
  }

  const initialization = (async () => {
    const config = await obtenerConfiguracionTenant(tenantKey);
    const sequelize = new Sequelize({
      host: config.host,
      port: Number(config.port),
      database: config.database,
      user: config.user,
      password: config.password,
      encoding: process.env.TENANT_ORM_ENCODING || "NONE",
      max: POOL_MAX,
      min: 0,
      cacheStatements: true,
      maxCacheSize: 100,
    });

    try {
      await sequelize.init();
      const models = registrarModelos(sequelize);

      tenantInstances.set(tenantKey, {
        sequelize,
        models,
      });

      return models;
    } catch (error) {
      await sequelize.close().catch(() => {});
      throw new Error(
        `No fue posible inicializar FirebirdORM para el tenant "${tenantKey}": ${error.message}`,
        { cause: error }
      );
    }
  })();

  pendingInitializations.set(tenantKey, initialization);

  try {
    return await initialization;
  } finally {
    pendingInitializations.delete(tenantKey);
  }
}

async function closeAllTenantDatabases() {
  const entries = Array.from(tenantInstances.entries());
  const results = await Promise.allSettled(
    entries.map(async ([tenantKey, instance]) => {
      await instance.sequelize.close();
      tenantInstances.delete(tenantKey);
    })
  );

  const errors = results
    .filter((result) => result.status === "rejected")
    .map((result) => result.reason);

  if (errors.length > 0) {
    throw new Error(
      `No se pudieron cerrar ${errors.length} instancia(s) ORM de tenant.`,
      { cause: errors[0] }
    );
  }
}

module.exports = {
  getTenantModels,
  closeAllTenantDatabases,
};
