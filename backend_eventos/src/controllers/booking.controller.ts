import { Request, Response } from "express";
import { connectDB } from "../config/db";
import { bookingCollection } from "../models/Booking";

export const createBooking = async (req: Request, res: Response) => {
  try {
    const db = await connectDB();

    const booking = {
      cliente: req.body.cliente,
      telefono: req.body.telefono,
      fecha: req.body.fecha,
      hora: req.body.hora,
      lugar: req.body.lugar,
      tipoEvento: req.body.tipoEvento,
      duracion: req.body.duracion,
      precio: req.body.precio,
      estado: "pendiente",
      createdAt: new Date(),
    };

    const result = await bookingCollection(db).insertOne(booking);

    res.json({ message: "Reserva creada", result });
  } catch (error) {
    res.status(500).json({ error: "Error creando reserva" });
  }
};

export const getBookings = async (_req: Request, res: Response) => {
  const db = await connectDB();
  const bookings = await bookingCollection(db).find().toArray();
  res.json(bookings);
};
