import { connectDB } from "../config/db";

import { ObjectId } from "mongodb";

export const getPaymentsRepository = async () => {

   const db = await connectDB();

   return db.collection("payments").find().toArray();
};

export const createPaymentRepository = async (
   paymentData: any
) => {

   const db = await connectDB();

   return db.collection("payments").insertOne(paymentData);
};

export const updatePaymentRepository = async (
   id: string,
   paymentData: any
) => {

   const db = await connectDB();

   return db.collection("payments").updateOne(
      {
         _id: new ObjectId(id)
      },
      {
         $set: paymentData
      }
   );
};

export const deletePaymentRepository = async (
   id: string
) => {

   const db = await connectDB();

   return db.collection("payments").deleteOne({
      _id: new ObjectId(id)
   });
};