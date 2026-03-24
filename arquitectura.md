# Documentación de Arquitectura

## Descripción general

El sistema está construido siguiendo los principios de **Clean Architecture**, separando las responsabilidades en capas bien definidas donde cada una depende únicamente de las capas interiores. Esto garantiza que la lógica de negocio sea independiente de frameworks, bases de datos y cualquier agente externo.

---

## Capas de la arquitectura

### 1. Dominio (`src/domain/`)
Es el núcleo del sistema. Contiene las entidades del negocio y los contratos (interfaces) que definen el comportamiento esperado. No depende de ninguna otra capa.

- **Entities:** representan los objetos del negocio (`Libro`, `Usuarios`, `Prestamo`)
- **Interfaces:** definen los contratos que deben cumplir los repositorios y servicios (`ILibroRepository`, `ILibroService`, `IUsuarioService`, `IPrestamoService`)

### 2. Aplicación (`src/application/`)
Contiene los casos de uso del sistema y los objetos de transferencia de datos. Depende únicamente del dominio.

- **UseCases/Services:** implementan la lógica de negocio (`LibroService`, `UsuarioService`, `PrestamoService`)
- **DTOs:** definen la estructura de los datos que entran y salen de la API (`LibroCrearDto`, `LibroActualizarDto`, `PaginacionDto`, etc.)

### 3. Infraestructura (`src/infrastructure/`)
Contiene las implementaciones concretas de los repositorios, la conexión a la base de datos, middlewares y configuraciones externas.

- **Repositories:** implementan las interfaces del dominio usando Prisma (`LibroRepository`, `UsuarioRepository`, `PrestamoRepository`)
- **Database:** configuración del cliente de Prisma (`prismaClient.ts`)
- **Middlewares:** lógica transversal como autenticación JWT (`authMiddleware.ts`)
- **Logs:** configuración de Winston (`logger.ts`)
- **Swagger:** configuración de la documentación (`swagger.ts`)

### 4. Presentación (`src/presentation/`)
Es la capa más externa. Recibe las peticiones HTTP, las delega a los servicios y devuelve las respuestas.

- **Controllers:** reciben el request y llaman al servicio correspondiente
- **Routes:** definen las rutas de la API y aplican los middlewares necesarios

---

## Patrones de diseño aplicados

### Repository
Abstrae el acceso a datos detrás de una interfaz. El servicio no sabe si los datos vienen de MongoDB, SQL u otra fuente.

```
ILibroRepository (interfaz) ← LibroService lo usa
LibroRepository (implementación) → usa Prisma → MongoDB
```

### Adapter
Se implementa mediante los adaptadores de infraestructura que traducen las interfaces (puertos) definidas en la aplicación hacia implementaciones concretas (por ejemplo, acceso a base de datos o controladores HTTP).

## Buenas practicas y principios a nivel de arquitectura aplicados

### Service (puerto de entrada)
Encapsula la lógica de negocio en servicios que implementan interfaces definidas en el dominio. El controller solo conoce la interfaz, no la implementación.

```
ILibroService (interfaz) ← LibroController lo usa
LibroService (implementación) → usa ILibroRepository
```

### DTO 
Separa los datos de entrada/salida de las entidades del dominio. Evita exponer campos internos y permite validar los datos antes de procesarlos.

```
Request HTTP → LibroCrearDto → LibroService → Libro (entidad) → LibroListadoDto → Response HTTP
```

### Middleware
Funciones que se ejecutan en la cadena de procesamiento de una petición antes de llegar al controller. Aplicado para autenticación JWT.

```
Request → authMiddleware → Controller → Response
```

### Singleton 
El cliente de Prisma se instancia una sola vez y se reutiliza en toda la aplicación.

```typescript
const prisma = new PrismaClient() // una sola instancia global
```

---

## Flujo de una petición

```
Cliente HTTP
    ↓
Routes (define la ruta y aplica middlewares)
    ↓
authMiddleware (verifica JWT si la ruta lo requiere)
    ↓
Controller (recibe request, extrae datos)
    ↓
Service (ejecuta lógica de negocio)
    ↓
Repository (accede a la base de datos)
    ↓
MongoDB Atlas
    ↓
Repository (retorna entidad)
    ↓
Service (mapea entidad a DTO de respuesta)
    ↓
Controller (retorna respuesta HTTP)
```

---

## Modelo de datos

### Libro
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | ObjectId | Identificador único |
| titulo | String | Título del libro |
| autor | String | Autor del libro |
| publicadoEn | Int | Año de publicación |
| estado | Enum | disponible, reservado, prestado |
| creadoEn | DateTime | Fecha de creación |
| actualizadoEn | DateTime | Fecha de última actualización |

### Usuarios
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | ObjectId | Identificador único |
| email | String | Correo electrónico (único) |
| password | String | Contraseña encriptada con bcrypt |

### Prestamo
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | ObjectId | Identificador único |
| libroId | ObjectId | Referencia al libro |
| usuarioId | ObjectId | Referencia al usuario |
| tipo | Enum | prestamo, reserva |
| estado | Enum | activo, devuelto, cancelado |
| fechaInicio | DateTime | Fecha de inicio |
| fechaFin | DateTime? | Fecha de fin (opcional) |

---

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Runtime | Node.js |
| Lenguaje | TypeScript |
| Framework | Express.js |
| ORM | Prisma v6 |
| Base de datos | MongoDB Atlas |
| Autenticación | JWT + bcryptjs |
| Logs | Winston |
| Documentación API | Swagger (OpenAPI 3.0) |
| Frontend | React + Vite + Tailwind CSS |