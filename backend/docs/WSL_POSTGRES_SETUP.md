# Configuración del entorno WSL + PostgreSQL + PgAdmin

Este documento explica la configuración que se dejó en el proyecto para que el backend y PostgreSQL funcionen correctamente en WSL, y por qué se evitó usar IPs de Windows o de WSL para la conexión local.

## Objetivo

El objetivo principal fue dejar un entorno reproducible y estable para desarrollo local, evitando errores de red comunes entre:

- Windows
- WSL (Linux virtual)
- PostgreSQL
- backend Node.js
- PgAdmin

La decisión técnica fue mantener todo el stack de desarrollo dentro de WSL, usando `localhost` como host de base de datos.

---

## Problema original

La primer causa de error fue mezclar entornos:

- el backend estaba corriendo dentro de WSL
- PostgreSQL se había configurado pensando en otra red
- se probaron IPs de Windows o de la interfaz virtual WSL
- `localhost` fue interpretado de distinta manera según el sistema

Eso provoca que el servidor de base de datos rechace la conexión porque no reconoce al cliente que intenta entrar o porque la IP no es alcanzable desde ese entorno.

---

## Regla general

La regla que se usó para este proyecto fue:

- Si backend y PostgreSQL están en el mismo entorno, usar `localhost`
- Si están en entornos distintos, usar una IP real y configurar red/firewall

Como el backend y la base de datos están corriendo en WSL, la conexión correcta es: `localhost`.

---

## Configuración final recomendada

### Backend

Se recomienda crear un archivo `.env` local con valores apropiados para el entorno de desarrollo, sin versionarlos en el repositorio.

Ejemplo de estructura:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=tu_password_local
DB_NAME=flujo_caja
```

Esto se usa en `backend/src/database/data-source.ts`:

```ts
host: process.env.DB_HOST ?? "localhost",
port: Number(process.env.DB_PORT ?? 5432),
username: process.env.DB_USER ?? "postgres",
password: process.env.DB_PASS ?? "postgres",
database: process.env.DB_NAME ?? "cash_flow",
```

Esto asegura que el backend intente conectar a PostgreSQL que está corriendo dentro del mismo entorno WSL.

---

## ¿Por qué no IP de Windows?

Porque `localhost` en Windows no es lo mismo que `localhost` en WSL.

- En Windows: `localhost` = Windows
- En WSL: `localhost` = Linux dentro de WSL

Si se usa la IP de Windows mientras el backend está corriendo en WSL, el backend intenta llegar a otra máquina, no a la base de datos local que está dentro de WSL.

Eso genera:

- timeouts
- fallos de conexión
- rechazo por `pg_hba.conf`
- mensajes de red que parecen no tener sentido si no se entiende el entorno

---

## ¿Qué es `pg_hba.conf`?

`pg_hba.conf` es el archivo de autenticación por host de PostgreSQL.

Su función es decidir:

- quién puede conectarse
- desde qué IP o red
- qué usuario puede entrar
- a qué base de datos
- y mediante qué método de autenticación

Por ejemplo, una regla típica es:

```conf
host    all             all             127.0.0.1/32            scram-sha-256
```

Esto significa:

- `host` = conexión por TCP/IP
- `all` = cualquier base de datos
- `all` = cualquier usuario
- `127.0.0.1/32` = solo desde localhost IPv4
- `scram-sha-256` = autenticación con contraseña

La clave es que esta regla debe permitir al cliente que intenta conectarse. Si se usa una IP de otra máquina o una IP virtual no alcanzable, PostgreSQL rechaza la conexión.

---

## ¿Qué es `postgresql.conf`?

`postgresql.conf` define cómo PostgreSQL escucha conexiones.

La configuración relevante es:

```conf
listen_addresses = 'localhost'
```

Esto hace que el servidor escuche en el loopback local de WSL, que es exactamente lo que precisamos para conexiones locales.

Si esta línea queda comentada con `#`, PostgreSQL ignora la configuración y puede dejar de aceptar conexiones por red local.

---

## ¿Por qué se decidió dejar todo en WSL?

Porque reduce la complejidad de la infraestructura de desarrollo.

Ventajas:

- no hay que lidiar con IPs de Windows
- no hay que abrir puertos entre sistemas
- no hay que mezclar redes virtuales
- el backend, PostgreSQL y PgAdmin viven en el mismo entorno
- el entorno es más reproducible al clonar el repo

---

## Configuración de PostgreSQL en WSL

Se validó esta estructura:

### 1) PostgreSQL corriendo en WSL

```bash
sudo service postgresql start
```

### 2) Verificar puerto y cluster

```bash
sudo -u postgres psql -c "SHOW port;"
```

Debe devolver `5432`.

### 3) Crear base de datos

```bash
sudo -u postgres psql
```

```sql
ALTER USER postgres WITH PASSWORD 'postgres';
CREATE DATABASE flujo_caja;
\q
```

### 4) PgAdmin en WSL

Se usa la URL local:

```text
http://127.0.0.1/pgadmin4
```

Y luego se conecta con:

- Host: `localhost`
- Puerto: `5432`
- Usuario: `postgres`
- Contraseña: `postgres`

---

## Cómo evitar errores en otros entornos

Si otro desarrollador quiere clonar el proyecto, lo más importante es no mezclar entornos:

1. Verificar si backend y PostgreSQL están en WSL
2. Verificar que el `.env` usa `localhost`
3. Verificar que `postgresql.conf` tiene `listen_addresses = 'localhost'`
4. Verificar que `pg_hba.conf` permite localhost
5. No usar IPs de Windows en este setup
6. No usar IPs de la interfaz virtual WSL cuando todo se ejecuta dentro de WSL

---

## Recomendación final

Este proyecto quedó configurado para desarrollo local en WSL con PostgreSQL local y PgAdmin local.

La configuración más segura y estable para este repo es:

- Backend en WSL
- PostgreSQL en WSL
- PgAdmin en WSL
- Host: `localhost`

Esto facilita mucho el trabajo diario y evita los errores de networking que aparecen cuando se mezcla Windows y WSL sin entender la capa de red.
