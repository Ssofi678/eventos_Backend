import { connectDB } from "../config/db";

import { ObjectId } from "mongodb";

export const createBookingRepository = async (
   data: any
) => {

   const db = await connectDB();

   return db.collection("bookings")
      .insertOne(data);
};

export const getBookingsRepository = async () => {

   const db = await connectDB();

   return db.collection("bookings")
      .find()
      .toArray();
};

export const updateBookingRepository = async (
   id: string,
   data: any
) => {

   const db = await connectDB();

   return db.collection("bookings")
      .updateOne(
         {
            _id: new ObjectId(id)
         },
         {
            $set: data
         }
      );
};

export const deleteBookingRepository = async (
   id: string
) => {

   const db = await connectDB();

   return db.collection("bookings")
      .deleteOne({
         _id: new ObjectId(id)
      });
};