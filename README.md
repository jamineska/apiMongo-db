# PRACTICA API

API REST desarrollada con Node.js, Express y MongoDB (mediante Mongoose) bajo arquitetura modular (modelos, rutas y controladores) para la gestión CRUD de productos y servicios.

## Puesta en marcha

1. Clona el repositorio:

```bash
git clone https://github.com/jamineska/apiMongo-db

```
2. Instala dependencias

```bash
    npm i
```
3. Renombra el archivo .env.template por .env y sustituye los datos

```javaScript

PORT=''el número del puerto
API_KEY='la apikey de xxxx'
URI = URI de xxxx

```
4. Arranca el servidor en modo desarrollo:
```bash
npm run dev
```

### Ejemplo de petición (`POST / PUT`)

```json
{
  "nombre": "Ejemplo",
  "descripcion": "Descripción del producto o servicio"
}
```
## Endpoints disponibles (`http://localhost:<PORT>/api/v1`)

* **Productos:** `GET /productos` | `GET /productos/:id` | `POST /productos` | `PUT /productos/:id` | `DELETE /productos/:id`
* **Servicios:** `GET /servicios` | `GET /servicios/:id` | `POST /servicios` | `PUT /servicios/:id` | `DELETE /servicios/:id`