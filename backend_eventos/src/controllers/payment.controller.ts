import { Request, Response } from "express";

import {
   getPaymentsRepository,
   createPaymentRepository,
   updatePaymentRepository,
   deletePaymentRepository
} from "../repositories/payment.repository";

export const getPayments = async (
   req: Request,
   res: Response
) => {

   try {

      const payments =
         await getPaymentsRepository();

      res.json(payments);

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error obteniendo pagos"
      });
   }
};

export const createPayment = async (
   req: Request,
   res: Response
) => {

   try {

      const paymentData = req.body;

      await createPaymentRepository(
         paymentData
      );

      res.status(201).json({
         message: "Pago registrado"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error creando pago"
      });
   }
};

export const updatePayment = async (
   req: Request,
   res: Response
) => {

   try {

      const { id } = req.params;

      await updatePaymentRepository(
         id,
         req.body
      );

      res.json({
         message: "Pago actualizado"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error actualizando pago"
      });
   }
};

export const deletePayment = async (
   req: Request,
   res: Response
) => {

   try {

      const { id } = req.params;

      await deletePaymentRepository(id);

      res.json({
         message: "Pago eliminado"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error eliminando pago"
      });
   }
};