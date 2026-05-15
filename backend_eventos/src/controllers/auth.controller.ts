import { Request, Response } from "express";

import bcrypt from "bcryptjs";

import {
   createUserRepository,
   findUserByEmailRepository
} from "../repositories/auth.repository";

export const register = async (req: Request, res: Response) => {

   try {

      const { name, email, password } = req.body;

      const existingUser = await findUserByEmailRepository(email);

      if (existingUser) {

         return res.status(400).json({
            message: "El usuario ya existe"
         });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = {
         name,
         email,
         password: hashedPassword,
         role: "user"
      };

      await createUserRepository(newUser);

      res.status(201).json({
         message: "Usuario registrado correctamente"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error registrando usuario"
      });
   }
};

import jwt from "jsonwebtoken";

export const login = async (req: Request, res: Response) => {

   try {

      const { email, password } = req.body;

      const user: any = await findUserByEmailRepository(email);

      if (!user) {

         return res.status(404).json({
            message: "Usuario no encontrado"
         });
      }

      const isPasswordValid = await bcrypt.compare(
         password,
         user.password
      );

      if (!isPasswordValid) {

         return res.status(401).json({
            message: "Contraseña incorrecta"
         });
      }

      const token = jwt.sign(
         {
            id: user._id,
            email: user.email,
            role: user.role
         },
         process.env.JWT_SECRET as string,
         {
            expiresIn: "2h"
         }
      );

      res.json({
         message: "Login exitoso",
         token
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error en login"
      });
   }
};