import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().min(2, "Name phải có ít nhất 2 ký tự"),

  phone: z.string().min(8, "Phone không hợp lệ"),

  email: z.string().email("Email không hợp lệ"),

  checkin: z.string().min(1, "Checkin required"),

  checkout: z.string().min(1, "Checkout required"),

  adults: z.number().min(1, "Adults phải lớn hơn 0"),

  price: z.number().min(0, "Price phải >= 0"),

  stay_name: z.string().min(2, "Stay name required"),
});
export type BookingInput = z.infer<typeof bookingSchema>;
