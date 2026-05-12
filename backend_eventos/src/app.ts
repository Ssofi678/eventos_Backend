import express from "express";
import cors from "cors";
import morgan from "morgan";
import bookingRoutes from "./routes/booking.routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/bookings", bookingRoutes);

export default app;
