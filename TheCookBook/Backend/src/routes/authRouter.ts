import express from 'express'
import { userSignIn, userSignUp } from '../controllers/authController'



export const authRouter = express.Router()

authRouter.post('/userSignUp',userSignUp)
authRouter.post('/userLogin',userSignIn)