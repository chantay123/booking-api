import { Request, Response } from "express";
import Booking from "../models/Booking";
import { bookingSchema } from "../../validators/booking.validator";

export const createBooking = async (req: Request, res: Response) => {
  try {
    const result = bookingSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation error",
        errors: result.error.issues,
      });
    }

    const booking = new Booking(result.data);
    const saved = await booking.save();

    res.json(saved);
  } catch (error) {
    res.status(500).json({ message: "Error creating booking" });
  }
};

export const getBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await Booking.find();

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
};
