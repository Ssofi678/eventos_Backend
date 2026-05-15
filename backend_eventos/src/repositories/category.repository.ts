import { connectDB } from "../config/db";

import { ObjectId } from "mongodb";

export const getCategoriesRepository = async () => {

   const db = await connectDB();

   return db.collection("categories").find().toArray();
};

export const createCategoryRepository = async (
   categoryData: any
) => {

   const db = await connectDB();

   return db.collection("categories").insertOne(categoryData);
};

export const updateCategoryRepository = async (
   id: string,
   categoryData: any
) => {

   const db = await connectDB();

   return db.collection("categories").updateOne(
      {
         _id: new ObjectId(id)
      },
      {
         $set: categoryData
      }
   );
};

export const deleteCategoryRepository = async (
   id: string
) => {

   const db = await connectDB();

   return db.collection("categories").deleteOne({
      _id: new ObjectId(id)
   });
};