import { Request, Response } from "express";

import {
   getArtistsRepository,
   createArtistRepository,
   updateArtistRepository,
   deleteArtistRepository
} from "../repositories/artist.repository";

export const getArtists = async (
   req: Request,
   res: Response
) => {

   try {

      const artists = await getArtistsRepository();

      res.json(artists);

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error obteniendo artistas"
      });
   }
};

export const createArtist = async (
   req: Request,
   res: Response
) => {

   try {

      await createArtistRepository(req.body);

      res.status(201).json({
         message: "Artista creado"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error creando artista"
      });
   }
};

export const updateArtist = async (
   req: Request,
   res: Response
) => {

   try {

      const { id } = req.params;

      await updateArtistRepository(id, req.body);

      res.json({
         message: "Artista actualizado"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error actualizando artista"
      });
   }
};

export const deleteArtist = async (
   req: Request,
   res: Response
) => {

   try {

      const { id } = req.params;

      await deleteArtistRepository(id);

      res.json({
         message: "Artista eliminado"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error eliminando artista"
      });
   }
};