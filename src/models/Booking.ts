import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    email: String,
    checkin: Date,
    checkout: Date,
    adults: Number,
    price: Number,
    stay_name: String,
  },
  { timestamps: true },
);

export default mongoose.model("Booking", BookingSchema);
