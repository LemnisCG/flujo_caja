# Backend - Flujo Caja

Este backend está desarrollado con Node.js y TypeORM, y se conecta a PostgreSQL para persistir la información del flujo de caja.

## Arquitectura del entorno

Para este proyecto se decidió mantener el backend y la base de datos dentro de WSL para evitar errores de red entre Windows y Linux.

La configuración final recomendada es:

- Backend: WSL
- PostgreSQL: WSL
- PgAdmin: WSL
- Host de conexión: `localhost`
- Puerto: `5432`

## ¿Por qué no se usa IP de Windows?

Porque `localhost` tiene un significado distinto según el entorno:

- En Windows: `localhost` apunta a Windows
- En WSL: `localhost` apunta al entorno Linux de WSL

Como backend y PostgreSQL están en WSL, la conexión correcta es `localhost` y no una IP de Windows o de la interfaz virtual WSL.

## Configuración de conexión

El backend toma la configuración desde un archivo `.env` local, que no debe subirse al repositorio.

Ejemplo de estructura:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=tu_password_local
DB_NAME=flujo_caja
```

y en TypeORM se usa así:

```ts
host: process.env.DB_HOST ?? "localhost",
port: Number(process.env.DB_PORT ?? 5432),
username: process.env.DB_USER ?? "postgres",
password: process.env.DB_PASS ?? "postgres",
database: process.env.DB_NAME ?? "cash_flow",
```

## PostgreSQL y PgAdmin en WSL

La idea es mantener todo el entorno local en WSL para que sea simple y reproducible.

Se configura PostgreSQL para escuchar en localhost y se permite acceso local en `pg_hba.conf`:

```conf
host    all             all             127.0.0.1/32            scram-sha-256
host    all             all             ::1/128                 scram-sha-256
```

Luego se conecta desde PgAdmin con:

- Host: `localhost`
- Puerto: `5432`
- Usuario: `postgres`
- Contraseña: `postgres`

## Documentación detallada

La explicación completa de por qué se configuró así se encuentra en:

- [docs/WSL_POSTGRES_SETUP.md](docs/WSL_POSTGRES_SETUP.md)

## Inicio rápido

```bash
cd backend
pnpm install
pnpm dev
```

Si la base de datos no está levantada en WSL, primero se debe iniciar PostgreSQL y crear la base de datos `flujo_caja`.

---

## Resumen

La configuración fue pensada para mantener un entorno homogéneo: todo dentro de WSL, sin mezclar redes de Windows con Linux, y usando `localhost` como host local de base de datos. Esto evita errores comunes de conexión y hace que el proyecto sea mucho más fácil de replicar para otros desarrolladores.
