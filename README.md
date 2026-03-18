# Real Estate Management Backend

Este es el backend para un sistema de gestión de inmuebles, creado con Node.js, Express, Sequelize y PostgreSQL. Este proyecto satisface la prueba técnica requerida.

## Requisitos del Sistema

- **Node.js**: v14 o superior.
- **PostgreSQL**: v12 o superior.
- **npm**: v6 o superior.

## Archivos de Configuración

1. Renombra o asegúrate de que exista un archivo `.env` en la raíz del proyecto.
2. Configura las siguientes variables de entorno en el archivo `.env`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=real_estate_management
JWT_SECRET=ndRlFQYVVzYAxm8WMQI2JAD2
```

3. Asegúrate de tener una base de datos creada en PostgreSQL llamada `real_estate_management` (o el nombre que configuraste en `DB_NAME`).

## Instrucciones de Instalación y Ejecución

1. **Instalar dependencias:**
   Ejecuta el siguiente comando en la raíz del proyecto para instalar todos los paquetes necesarios.
   ```bash
   npm install
   ```

2. **Iniciar el servidor:**
   Para iniciar el servidor en modo producción/estándar:
   ```bash
   npm start
   ```
   
   O si deseas iniciarlo en modo desarrollo usando re-carga automática:
   ```bash
   npm run dev
   ```

3. **Sincronización de Base de Datos:**
   Al iniciar la aplicación (`npm start`), Sequelize se conectará a la base de datos PostgreSQL y sincronizará los modelos automáticamente, creando las tablas `Users` y `Houses` si no existen.

## Endpoints Principales

- **Auth**
  - `POST /auth/register`: Registrar un nuevo usuario.
  - `POST /auth/login`: Iniciar sesión y recibir un token JWT.
- **Users** (Requieren autenticación)
  - `GET /users`: Listar todos los usuarios.
  - `PUT /users/:id`: Actualizar datos del usuario.
  - `DELETE /users/:id`: Eliminar un usuario.
- **Houses** (Requieren autenticación)
  - `POST /houses`: Crear una nueva venta de casa.
  - `GET /houses`: Listar todas las ventas.
  - `GET /houses/:id`: Detalles de una venta específica.
  - `PUT /houses/:id`: Editar datos de la venta.
  - `DELETE /houses/:id`: Eliminar una venta de casa.
