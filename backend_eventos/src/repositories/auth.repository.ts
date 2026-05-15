import { connectDB } from "../config/db";

export const createUserRepository = async (userData: any) => {

   const db = await connectDB();

   return db.collection("users").insertOne(userData);
};

export const findUserByEmailRepository = async (email: string) => {

   const db = await connectDB();

   return db.collection("users").findOne({ email });
};