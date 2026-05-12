import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGO_URI as string;

if (!uri) {
  throw new Error("MONGO_URI no definida");
}

const client = new MongoClient(uri);

export const connectDB = async () => {
  try {
    await client.connect();
    console.log("Conectado a MongoDB");
    return client.db("eventos_db");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

export default client;
