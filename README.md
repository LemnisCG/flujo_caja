# Flujo Caja

Aplicación para gestión de flujo de caja con backend en Node.js y frontend en Next.js.

## Stack

- Backend: Node.js + TypeORM + PostgreSQL
- Frontend: Next.js
- Entorno local recomendado: WSL

## Configuración recomendada del entorno

Este proyecto fue configurado para correr en WSL, manteniendo PostgreSQL y PgAdmin dentro del mismo entorno para evitar errores de red entre Windows y Linux.

La configuración correcta es:

- Backend en WSL
- PostgreSQL en WSL
- PgAdmin en WSL
- Host de conexión: `localhost`
- Puerto: `5432`

## ¿Por qué esta decisión?

El problema principal era mezclar entornos:

- Windows y WSL no comparten el mismo `localhost`
- PostgreSQL y el backend estaban en WSL, pero se intentó conectarse usando IPs de Windows o de la red virtual de WSL
- Eso generaba errores de conexión y reglas de seguridad que bloqueaban la comunicación

Por eso, para este proyecto se dejó una configuración local y consistente:

- todo corre en WSL
- la base de datos escucha en localhost
- el backend usa `DB_HOST=localhost`

## Documentación detallada

La explicación completa de esta configuración y el porqué se encuentra en:

- [backend/docs/WSL_POSTGRES_SETUP.md](backend/docs/WSL_POSTGRES_SETUP.md)

## Configuración del backend

El backend usa variables de entorno locales en un archivo `.env` que no debe versionarse en el repositorio.

Ejemplo de estructura:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=tu_password_local
DB_NAME=flujo_caja
```

## Recomendación para otros desarrolladores

Si otra persona clona este repositorio, lo ideal es mantener este mismo esquema para evitar errores similares:

1. Ejecutar el proyecto dentro de WSL
2. Levantar PostgreSQL dentro de WSL
3. Conectar PgAdmin también en WSL
4. Usar `localhost` para la base de datos
5. No mezclar IPs de Windows con WSL

---

## Estructura del repositorio

- [backend/](backend/)
- [frontend/](frontend/)
- [backend/docs/](backend/docs/)
- [backend/docs/WSL_POSTGRES_SETUP.md](backend/docs/WSL_POSTGRES_SETUP.md)

Este README es una vista general del proyecto, mientras que la guía detallada en la carpeta de documentación explica la arquitectura y la decisión técnica que se tomó para el entorno de desarrollo.

- todo local
- sin IPs de Windows
- sin redes virtuales mezcladas

Esto permite que el entorno sea más predecible, más fácil de depurar y menos propenso a errores de conexión al clonar el repositorio.
