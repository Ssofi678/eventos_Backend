import { Router } from "express";

import {
   getUsers,
   createUser,
   updateUser,
   deleteUser
} from "../controllers/user.controller";

import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", verifyToken, getUsers);

router.post("/", verifyToken, createUser);

router.put("/:id", verifyToken, updateUser);

router.delete("/:id", verifyToken, deleteUser);

export default router;