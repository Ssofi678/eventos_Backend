import { Request, Response } from "express";
import { connectDB } from "../config/db";
import {

   createBookingRepository,

   getBookingsRepository,

   updateBookingRepository,

   deleteBookingRepository

} from "../repositories/booking.repository";
import { bookingCollection } from "../models/Booking";
import {
  findAvailableArtistRepository,
  addBusyDateRepository
} from "../repositories/artist.repository";
import { ObjectId } from "mongodb";
import {
   generateEventNotifications
} from "../services/notification.service";

export const createBooking = async (
  req: Request,
  res: Response
) => {

  try {

    const db = await connectDB();

    const {
      cliente,
      telefono,
      fecha,
      hora,
      lugar,
      tipoEvento,
      duracion,
      precio,
      genero
    } = req.body;

    const artistaDisponible =
      await findAvailableArtistRepository(
        genero,
        tipoEvento,
        fecha
      );

    if (!artistaDisponible) {

      return res.status(404).json({
        message:
          "No hay músicos disponibles para esa fecha"
      });
    }

    const booking = {

      cliente,
      telefono,
      fecha,
      hora,
      lugar,
      tipoEvento,
      duracion,
      precio,

      genero,

      artistaAsignado:
        artistaDisponible.name,

      generosArtista:
        artistaDisponible.genres,

      estado: "pendiente",

      createdAt: new Date(),
    };

    const result =
    await createBookingRepository(
      booking
    );

    await addBusyDateRepository(
      artistaDisponible._id.toString(),
      fecha
    );

    res.json({
      message: "Reserva creada",
      artistaAsignado:
        artistaDisponible.name,
      result
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Error creando reserva"
    });
  }
};

export const getBookings = async (
   _req: Request,
   res: Response
) => {

   try {

      const db = await connectDB();

      const bookings =
      await getBookingsRepository();

      const notifications =
         generateEventNotifications(
            bookings
         );

      res.json({
         bookings,
         notifications
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         error: "Error obteniendo reservas"
      });
   }
};

export const updateBooking = async (
   req: Request,
   res: Response
) => {

   try {

      const { id } = req.params;

      await updateBookingRepository(
         id,
         req.body
      );

      res.json({
         message:
         "Reserva actualizada"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         error:
         "Error actualizando reserva"
      });
   }
};

export const deleteBooking = async (
   req: Request,
   res: Response
) => {

   try {

      const { id } = req.params;

      await deleteBookingRepository(id);

      res.json({
         message:
         "Reserva eliminada"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         error:
         "Error eliminando reserva"
      });
   }
};

export const updateBookingPayment = async (
  req: Request,
  res: Response
) => {

  try {

    const db = await connectDB();

    const { id } = req.params;

    const { amount } = req.body;

    const booking = await bookingCollection(db).findOne({
      _id: new ObjectId(id)
    });

    if (!booking) {

      return res.status(404).json({
        error: "Reserva no encontrada"
      });
    }

    const abonadoActual =
      booking.abonado || 0;

    const nuevoAbono =
      abonadoActual + Number(amount);

    const precioTotal =
      Number(booking.precio);

    let estadoPago = "pendiente";

    if (nuevoAbono >= precioTotal) {

      estadoPago = "pagado";

    } else if (nuevoAbono > 0) {

      estadoPago = "abonado";
    }

    await bookingCollection(db).updateOne(
      {
        _id: new ObjectId(id)
      },
      {
        $set: {
          abonado: nuevoAbono,
          estadoPago
        }
      }
    );

    res.json({
      message: "Pago actualizado"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Error actualizando pago"
    });
  }
};
