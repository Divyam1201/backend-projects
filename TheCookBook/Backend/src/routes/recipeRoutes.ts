import express from 'express'
import { createRecipe, getAllRecipes, getSingleRecipe } from '../controllers/recipeController'

export const recipeRouter = express.Router()

recipeRouter.get('/',getAllRecipes)
recipeRouter.post('/addRecipe',createRecipe)
recipeRouter.get('/:id',getSingleRecipe)
