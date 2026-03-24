import { Router } from "express"
import { LibroService } from "../../application/usecases/LibroService"
import { LibroRepository } from "../../infrastructure/repositories/LibroRepository"
import { LibroController } from "../controllers/LibroController"
import { authMiddleware } from "../../infrastructure/middlewares/authMiddleware"

const router = Router()

const libroRepository = new LibroRepository()
const libroService = new LibroService(libroRepository)
const libroController = new LibroController(libroService)


/**
 * @swagger
 * components:
 *   schemas:
 *     Libro:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: ID autogenerado
 *         titulo:
 *           type: string
 *         autor:
 *           type: string
 *         publicadoEn:
 *           type: integer
 *         estado:
 *           type: string
 *           enum: [disponible, reservado, prestado]
 *         creadoEn:
 *           type: string
 *           format: date-time
 *         actualizadoEn:
 *           type: string
 *           format: date-time
 *     LibroCrearDto:
 *       type: object
 *       required:
 *         - titulo
 *         - autor
 *         - publicadoEn
 *       properties:
 *         titulo:
 *           type: string
 *           example: "El Principito"
 *         autor:
 *           type: string
 *           example: "Antoine de Saint-Exupéry"
 *         publicadoEn:
 *           type: integer
 *           example: 1943
 *         estado:
 *           type: string
 *           enum: [disponible, reservado, prestado]
 *           example: "disponible"
 *     LibroActualizarDto:
 *       type: object
 *       properties:
 *         titulo:
 *           type: string
 *           example: "El Principito"
 *         autor:
 *           type: string
 *           example: "Antoine de Saint-Exupéry"
 *         publicadoEn:
 *           type: integer
 *           example: 1943
 *         estado:
 *           type: string
 *           enum: [disponible, reservado, prestado]
 *           example: "disponible"
 */

/**
 * @swagger
 * /api/libros:
 *   post:
 *     summary: Crear un nuevo libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LibroCrearDto'
 *     responses:
 *       201:
 *         description: Libro creado exitosamente
 *       401:
 *         description: No autorizado
 *       400:
 *         description: Error al crear el libro
 */
router.post('/',authMiddleware, (req, res) => libroController.crear(req, res))

/**
 * @swagger
 * /api/libros:
 *   get:
 *     summary: Listar todos los libros
 *     tags: [Libros]
 *     parameters:
 *       - in: query
 *         name: pagina
 *         schema:
 *           type: integer
 *         description: Número de página
 *       - in: query
 *         name: limite
 *         schema:
 *           type: integer
 *         description: Cantidad de resultados por página
 *       - in: query
 *         name: filtro
 *         schema:
 *           type: string
 *         description: Filtrar por título o autor
 *       - in: query
 *         name: orden
 *         schema:
 *           type: string
 *         description: Campo por el cual ordenar
 *     responses:
 *       200:
 *         description: Lista de libros
 */
router.get('/', (req, res) => libroController.listar(req, res))

/**
 * @swagger
 * /api/libros/{id}:
 *   get:
 *     summary: Obtener un libro por ID
 *     tags: [Libros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del libro
 *     responses:
 *       200:
 *         description: Libro encontrado
 *       404:
 *         description: Libro no encontrado
 */
router.get('/:id', (req, res) => libroController.obtenerPorId(req, res))

/**
 * @swagger
 * /api/libros/{id}:
 *   put:
 *     summary: Actualizar un libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LibroActualizarDto'
 *     responses:
 *       200:
 *         description: Libro actualizado
 *       401:
 *         description: No autorizado
 */
router.put('/:id',authMiddleware, (req, res) => libroController.actualizar(req, res))

/**
 * @swagger
 * /api/libros/{id}:
 *   delete:
 *     summary: Eliminar un libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Libro eliminado
 *       401:
 *         description: No autorizado
 */
router.delete('/:id',authMiddleware, (req, res) => libroController.eliminar(req, res))

export default router