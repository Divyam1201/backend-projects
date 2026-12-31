import express from 'express'
import { recipeRouter } from './recipeRoutes'
import { userRouter } from './userRouter'
import { authRouter } from './authRouter'

export const appRouter = express.Router()


appRouter.use('/auth',authRouter)
appRouter.use('/recipes',recipeRouter)
appRouter.use('/users',userRouter)
