import { Request, Response } from "express";
import { getUsersRepository } from "../repositories/user.repository";

export const getUsers = async (req: Request, res: Response) => {

   try {

      const users = await getUsersRepository();

      res.json(users);

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error obteniendo usuarios"
      });
   }
};

import {
   createUserRepository,
   updateUserRepository,
   deleteUserRepository
} from "../repositories/user.repository";

export const createUser = async (
   req: Request,
   res: Response
) => {

   try {

      const userData = req.body;

      await createUserRepository(userData);

      res.status(201).json({
         message: "Usuario creado"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error creando usuario"
      });
   }
};

export const updateUser = async (
   req: Request,
   res: Response
) => {

   try {

      const { id } = req.params;

      await updateUserRepository(id, req.body);

      res.json({
         message: "Usuario actualizado"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error actualizando usuario"
      });
   }
};

export const deleteUser = async (
   req: Request,
   res: Response
) => {

   try {

      const { id } = req.params;

      await deleteUserRepository(id);

      res.json({
         message: "Usuario eliminado"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error eliminando usuario"
      });
   }
};