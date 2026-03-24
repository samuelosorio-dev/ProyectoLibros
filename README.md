# API de Gestión de Libros

Sistema de gestión de libros con autenticación JWT, préstamos y reservas. Construido con Node.js, TypeScript, Express, Prisma y MongoDB Atlas.

---

## Requisitos previos

Asegúrate de tener instalado lo siguiente antes de continuar:

- [Node.js](https://nodejs.org/) v18 o superior
- [npm](https://www.npmjs.com/) v9 o superior
- Una cuenta gratuita en [MongoDB Atlas](https://www.mongodb.com/atlas) (ver instrucciones abajo)

---

## Estructura del proyecto

```
proyectoLibros/       ← API REST (Backend)
ReactLibros/          ← Interfaz de usuario (Frontend)
```

---

## Configuración del Backend

### 1. Clonar el repositorio e instalar dependencias

```bash
cd proyectoLibros
npm install
```

### 2. Crear el archivo de variables de entorno

El archivo `.env` **no se sube al repositorio** por seguridad. Debes crearlo manualmente en la raíz de `proyectoLibros/` con el siguiente contenido:

```env
DATABASE_URL="aquí va tu cadena de conexión de MongoDB Atlas"
JWT_SECRET="cualquier_texto_secreto_seguro"
PORT=3000
```

### 3. Obtener la cadena de conexión de MongoDB Atlas

Si no tienes una cuenta, sigue estos pasos:

1. Ve a [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas) y crea una cuenta gratuita
2. Crea un cluster gratuito **M0**
3. En la sección **Database Access**, crea un usuario con usuario y contraseña
4. En la sección **Network Access**, agrega `0.0.0.0/0` para permitir acceso desde cualquier IP
5. En tu cluster, haz clic en **Connect → Drivers**
6. Copia la cadena de conexión y agrégala al `.env` reemplazando los valores correspondientes:

```env
DATABASE_URL="mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/librosDB?retryWrites=true&w=majority"
```

> **Importante:** reemplaza `<usuario>`, `<password>` y `<cluster>` con tus datos reales. No olvides agregar `/librosDB` antes del `?` para especificar el nombre de la base de datos.

### 4. Generar el cliente de Prisma

Este paso es obligatorio para que Prisma pueda conectarse a la base de datos:

```bash
npx prisma generate
```

> No es necesario correr migraciones ya que MongoDB Atlas crea las colecciones automáticamente cuando se insertan los primeros documentos.

### 5. Ejecutar el backend

```bash
npm run dev
```

El servidor estará disponible en:
- **API:** `http://localhost:3000`
- **Documentación Swagger:** `http://localhost:3000/api-docs`

---

## Configuración del Frontend

### 1. Instalar dependencias

```bash
cd ReactLibros
npm install
```

### 2. Crear el archivo de variables de entorno

El archivo `.env` **no se sube al repositorio**. Debes crearlo manualmente en la raíz de `ReactLibros/` con el siguiente contenido:

```env
VITE_API_URL=http://localhost:3000/api
```

> **Nota:** asegúrate de que el backend esté corriendo antes de iniciar el frontend.

### 3. Ejecutar el frontend

```bash
npm run dev
```

El frontend estará disponible en `http://localhost:5173` o el puerto que Vite asigne.

---

## Endpoints principales

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/api/auth/registro` | Registrar usuario | No |
| POST | `/api/auth/login` | Iniciar sesión | No |
| GET | `/api/libros` | Listar libros | No |
| POST | `/api/libros` | Crear libro | Sí |
| GET | `/api/libros/:id` | Obtener libro | No |
| PUT | `/api/libros/:id` | Actualizar libro | Sí |
| DELETE | `/api/libros/:id` | Eliminar libro | Sí |
| POST | `/api/prestamos/prestamo` | Crear préstamo | Sí |
| POST | `/api/prestamos/reserva` | Crear reserva | Sí |
| PUT | `/api/prestamos/:id/devolver` | Devolver libro | Sí |
| PUT | `/api/prestamos/:id/cancelar` | Cancelar reserva | Sí |
| GET | `/api/prestamos/mis-prestamos` | Ver mis préstamos | Sí |

> Para los endpoints que requieren autenticación, incluye el header `Authorization: Bearer <token>` obtenido al hacer login.

---

## Parámetros de consulta para listar libros

El endpoint `GET /api/libros` acepta los siguientes parámetros opcionales:

| Parámetro | Tipo | Descripción | Ejemplo |
|-----------|------|-------------|---------|
| `pagina` | number | Número de página | `?pagina=1` |
| `limite` | number | Resultados por página | `?limite=10` |
| `filtro` | string | Filtrar por título o autor | `?filtro=principito` |
| `orden` | string | Campo por el que ordenar | `?orden=titulo` |

---

## Tecnologías utilizadas

**Backend:**
- Node.js + TypeScript
- Express.js
- Prisma ORM v6
- MongoDB Atlas
- JSON Web Tokens (JWT)
- bcryptjs
- Winston (logs)
- Swagger (documentación)

**Frontend:**
- React + TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router DOM

---

## Logs

Los logs se guardan automáticamente en la carpeta `logs/` del backend:

- `logs/combined.log` → todos los eventos
- `logs/error.log` → solo errores

---

## Configuración de CORS

El backend tiene configurado CORS para permitir solicitudes desde el frontend. Si Vite asigna un puerto diferente al `5174`, debes actualizar la configuración en `src/app.ts`:

```typescript
app.use(cors({
  origin: 'http://localhost:PUERTO_DE_VITE', // cambia esto por el puerto que asigne Vite
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
```

> **Cómo saber el puerto de Vite:** al correr `npm run dev` en el frontend, Vite muestra en consola el puerto asignado, por ejemplo `Local: http://localhost:5173`. Ese es el valor que debes poner en `origin`.

---

## Notas adicionales

- La carpeta `logs/` se crea automáticamente al iniciar el servidor
- Las colecciones de MongoDB se crean automáticamente al insertar el primer documento
- El token JWT tiene una duración de 24 horas
- La contraseña se almacena encriptada con bcrypt (nunca en texto plano)