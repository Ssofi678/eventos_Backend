"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBookings = exports.createBooking = void 0;
const db_1 = require("../config/db");
const Booking_1 = require("../models/Booking");
const createBooking = async (req, res) => {
    try {
        const db = await (0, db_1.connectDB)();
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
        const result = await (0, Booking_1.bookingCollection)(db).insertOne(booking);
        res.json({ message: "Reserva creada", result });
    }
    catch (error) {
        res.status(500).json({ error: "Error creando reserva" });
    }
};
exports.createBooking = createBooking;
const getBookings = async (_req, res) => {
    const db = await (0, db_1.connectDB)();
    const bookings = await (0, Booking_1.bookingCollection)(db).find().toArray();
    res.json(bookings);
};
exports.getBookings = getBookings;
