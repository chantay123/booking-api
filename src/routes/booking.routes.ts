import { Router } from "express";
import { createBooking, getBookings } from "../controllers/booking.controller";

const router = Router();

/**
 * @swagger
 * /api/booking:
 *   get:
 *     summary: Get all bookings
 *     responses:
 *       200:
 *         description: List of bookings
 */
router.get("/booking", getBookings);

/**
 * @swagger
 * /api/booking:
 *   post:
 *     summary: Create a new booking
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               checkin:
 *                 type: string
 *               checkout:
 *                 type: string
 *               adults:
 *                 type: number
 *               price:
 *                 type: number
 *               stay_name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Booking created
 */
router.post("/booking", createBooking);

export default router;
