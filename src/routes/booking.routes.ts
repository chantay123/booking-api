import { Router } from "express";
import { createBooking, getBookings } from "../controllers/booking.controller";

const router = Router();

router.post("/booking", createBooking);
router.get("/booking", getBookings);

export default router;
