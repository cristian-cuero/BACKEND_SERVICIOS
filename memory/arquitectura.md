---
name: arquitectura-modular
description: Estándar de arquitectura para el proyecto: Capas Controller, Service, Repository, Helpers.
metadata:
  type: project
---

**Why:** El proyecto es una migración masiva de VB6.0 y crecerá exponencialmente. Necesitamos modularidad, legibilidad y facilidad de mantenimiento.

**How to apply:**
1. **Routes**: Definen endpoints.
2. **Controllers**: Manejan HTTP (req, reply, status codes). No contienen lógica de negocio.
3. **Services**: Contienen toda la lógica de negocio, orquestan llamadas a repositorios y helpers.
4. **Repositories**: Acceso puro a datos (SQL/Firebird). Transaccionales.
5. **Helpers**: Lógica de soporte (validaciones, formateos, generadores de IDs, bitácora).

*Todos los módulos deben seguir esta estructura para asegurar escalabilidad.*
[[migracion-vb6-backend]]
