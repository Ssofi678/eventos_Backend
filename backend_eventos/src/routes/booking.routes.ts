import { Router } from "express";
import {
  createBooking,
  getBookings,
  updateBookingPayment,
  updateBooking,
  deleteBooking
} from "../controllers/booking.controller";

const router = Router();

router.post("/", createBooking);
router.get("/", getBookings);
router.put("/:id/payment", updateBookingPayment);
router.put("/:id", updateBooking);
router.delete("/:id", deleteBooking);

export default router;
