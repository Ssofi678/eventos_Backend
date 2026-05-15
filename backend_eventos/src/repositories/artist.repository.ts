import { connectDB } from "../config/db";

import { ObjectId } from "mongodb";

export const getArtistsRepository = async () => {

   const db = await connectDB();

   return db.collection("artists").find().toArray();
};

export const createArtistRepository = async (
   artistData: any
) => {

   const db = await connectDB();

   return db.collection("artists").insertOne(artistData);
};

export const updateArtistRepository = async (
   id: string,
   artistData: any
) => {

   const db = await connectDB();

   return db.collection("artists").updateOne(
      {
         _id: new ObjectId(id)
      },
      {
         $set: artistData
      }
   );
};

export const deleteArtistRepository = async (
   id: string
) => {

   const db = await connectDB();

   return db.collection("artists").deleteOne({
      _id: new ObjectId(id)
   });
};

export const findAvailableArtistRepository = async (
   genre: string,
   eventType: string,
   date: string
) => {

   const db = await connectDB();

   return db.collection("artists").findOne({

      genres: genre,

      eventTypes: eventType,

      busyDates: {
         $ne: date
      }
   });
};

export const addBusyDateRepository = async (
   artistId: string,
   date: string
) => {

   const db = await connectDB();

   return db.collection("artists").updateOne(
      {
         _id: new ObjectId(artistId)
      },
      {
         $set: {
            updatedAt: new Date()
         },
         $push: {
            busyDates: date
         }
      } as any
   );
};