import { Router } from "express"
import { PrestamoService } from "../../application/usecases/PrestamoService"
import { authMiddleware } from "../../infrastructure/middlewares/authMiddleware"
import { LibroRepository } from "../../infrastructure/repositories/LibroRepository"
import { PrestamoRepository } from "../../infrastructure/repositories/PrestamoRepository"
import { PrestamoController } from "../controllers/PrestamoController"

const router = Router()

const prestamoRepository = new PrestamoRepository()
const libroRepository = new LibroRepository()
const prestamoService = new PrestamoService(prestamoRepository, libroRepository)
const prestamoController = new PrestamoController(prestamoService)

/**
 * @swagger
 * /api/prestamos/prestamo:
 *   post:
 *     summary: Crear un préstamo de libro
 *     tags: [Prestamos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - libroId
 *             properties:
 *               libroId:
 *                 type: string
 *                 example: "67abc123..."
 *     responses:
 *       201:
 *         description: Préstamo creado
 *       400:
 *         description: Error al crear préstamo
 *       401:
 *         description: No autorizado
 */
router.post('/prestamo', authMiddleware, (req, res) => prestamoController.crearPrestamo(req as any, res))

/**
 * @swagger
 * /api/prestamos/reserva:
 *   post:
 *     summary: Crear una reserva de libro
 *     tags: [Prestamos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - libroId
 *             properties:
 *               libroId:
 *                 type: string
 *                 example: "67abc123..."
 *     responses:
 *       201:
 *         description: Reserva creada
 *       400:
 *         description: Error al crear reserva
 *       401:
 *         description: No autorizado
 */
router.post('/reserva', authMiddleware, (req, res) => prestamoController.crearReserva(req as any, res))

/**
 * @swagger
 * /api/prestamos/{id}/devolver:
 *   put:
 *     summary: Devolver un libro prestado
 *     tags: [Prestamos]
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
 *         description: Libro devuelto
 *       400:
 *         description: Error al devolver
 *       401:
 *         description: No autorizado
 */
router.put('/:id/devolver', authMiddleware, (req, res) => prestamoController.devolverLibro(req as any, res))

/**
 * @swagger
 * /api/prestamos/{id}/cancelar:
 *   put:
 *     summary: Cancelar una reserva
 *     tags: [Prestamos]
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
 *         description: Reserva cancelada
 *       400:
 *         description: Error al cancelar
 *       401:
 *         description: No autorizado
 */
router.put('/:id/cancelar', authMiddleware, (req, res) => prestamoController.cancelarReserva(req as any, res))

/**
 * @swagger
 * /api/prestamos/mis-prestamos:
 *   get:
 *     summary: Listar préstamos del usuario autenticado
 *     tags: [Prestamos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de préstamos
 *       401:
 *         description: No autorizado
 */
router.get('/mis-prestamos', authMiddleware, (req, res) => prestamoController.listarPorUsuario(req as any, res))

export default router