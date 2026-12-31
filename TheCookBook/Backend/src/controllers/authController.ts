import { userModel } from '../models/userModel'
import fs from 'fs/promises'
import path from 'path'
import { Request, Response } from 'express'
import { generateJWTtoken, hashPassword } from '../utils/helper'
import bcrypt from 'bcrypt';

const privateKey = await fs.readFile(path.resolve('private_key.pem'), 'utf-8')
const userSignUp = async (req: Request, res: Response) => {
    try {
        let userData = req.body
        userData.password = await hashPassword(userData.password)
        userData.token = await generateJWTtoken(userData, privateKey)
        const newUser = new userModel(userData)
        await newUser.save()
        res.status(201).json({ message: "user signin successful", body: userData })
    } catch (error) {
        console.log(error)
        res.status(400).json({ message: "user signin failed", error })
    }
}
const userSignIn = async (req: Request, res: Response) => {
    const userData = req.body
    try {
        let userInDB = await userModel.findOne({ email: userData.email })
        if (userInDB) {
            const passwordAuthenticate = await bcrypt.compare(userData.password, userInDB.password)
            if (passwordAuthenticate) {
                userInDB.token = await generateJWTtoken(userInDB, privateKey)
                await userInDB.save()
                res.status(200).json({ email: userInDB.email, token: userInDB.token })
            }
            else {
                res.status(401).json({ error: "Authentication Failed", message: "either username or password is not valid" })
            }
        }
        else {
            res.status(401).json({ error: "Invalid login", message: "user does not have an account" })
        }

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Something went wrong" })
    }
}

export { userSignUp, userSignIn }