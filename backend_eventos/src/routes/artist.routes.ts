import { Router } from "express";

import {
   getArtists,
   createArtist,
   updateArtist,
   deleteArtist
} from "../controllers/artist.controller";

import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", verifyToken, getArtists);

router.post("/", verifyToken, createArtist);

router.put("/:id", verifyToken, updateArtist);

router.delete("/:id", verifyToken, deleteArtist);

export default router;