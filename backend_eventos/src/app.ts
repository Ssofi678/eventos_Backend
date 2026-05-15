import express from "express";
import cors from "cors";
import morgan from "morgan";
import bookingRoutes from "./routes/booking.routes";
import userRoutes from "./routes/user.routes";
import authRoutes from "./routes/auth.routes";
import categoryRoutes from "./routes/category.routes";
import artistRoutes from "./routes/artist.routes";
import paymentRoutes from "./routes/payment.routes";


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.use(morgan("dev"));
app.use("/api/v1/bookings", bookingRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/artists", artistRoutes);
app.use("/api/v1/payments", paymentRoutes);


export default app;
