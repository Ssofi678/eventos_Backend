import { connectDB } from "../config/db";
import { ObjectId } from "mongodb";

export const getUsersRepository = async () => {

   const db = await connectDB();

   return db
   .collection("users")
   .find({}, { projection: { password: 0 } })
   .toArray();

   
};

export const createUserRepository = async (userData: any) => {

   const db = await connectDB();

   return db.collection("users").insertOne(userData);
};

export const updateUserRepository = async (
   id: string,
   userData: any
) => {

   const db = await connectDB();

   return db.collection("users").updateOne(
      {
         _id: new ObjectId(id)
      },
      {
         $set: userData
      }
   );
};

export const deleteUserRepository = async (id: string) => {

   const db = await connectDB();

   return db.collection("users").deleteOne({
      _id: new ObjectId(id)
   });
};

