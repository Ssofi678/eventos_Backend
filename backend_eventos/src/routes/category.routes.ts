import { Router } from "express";

import {
   getCategories,
   createCategory,
   updateCategory,
   deleteCategory
} from "../controllers/category.controller";

import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", verifyToken, getCategories);

router.post("/", verifyToken, createCategory);

router.put("/:id", verifyToken, updateCategory);

router.delete("/:id", verifyToken, deleteCategory);

export default router;