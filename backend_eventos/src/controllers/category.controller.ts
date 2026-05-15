import { Request, Response } from "express";

import {
   getCategoriesRepository,
   createCategoryRepository,
   updateCategoryRepository,
   deleteCategoryRepository
} from "../repositories/category.repository";

export const getCategories = async (
   req: Request,
   res: Response
) => {

   try {

      const categories = await getCategoriesRepository();

      res.json(categories);

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error obteniendo categorías"
      });
   }
};

export const createCategory = async (
   req: Request,
   res: Response
) => {

   try {

      const categoryData = req.body;

      await createCategoryRepository(categoryData);

      res.status(201).json({
         message: "Categoría creada"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error creando categoría"
      });
   }
};

export const updateCategory = async (
   req: Request,
   res: Response
) => {

   try {

      const { id } = req.params;

      await updateCategoryRepository(id, req.body);

      res.json({
         message: "Categoría actualizada"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error actualizando categoría"
      });
   }
};

export const deleteCategory = async (
   req: Request,
   res: Response
) => {

   try {

      const { id } = req.params;

      await deleteCategoryRepository(id);

      res.json({
         message: "Categoría eliminada"
      });

   } catch (error) {

      console.error(error);

      res.status(500).json({
         message: "Error eliminando categoría"
      });
   }
};