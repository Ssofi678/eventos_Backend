import { Db } from "mongodb";

export const bookingCollection = (db: Db) => db.collection("bookings");
