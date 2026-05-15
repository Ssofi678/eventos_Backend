import { Router } from "express";

import {
   getPayments,
   createPayment,
   updatePayment,
   deletePayment
} from "../controllers/payment.controller";

import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", verifyToken, getPayments);

router.post("/", verifyToken, createPayment);

router.put("/:id", verifyToken, updatePayment);

router.delete("/:id", verifyToken, deletePayment);

export default router;