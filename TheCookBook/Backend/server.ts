import express from 'express'
import mongoose from 'mongoose'
import 'dotenv/config'
import cors from 'cors'
import {appRouter} from './src/routes/routesHandler'
import { connectDB } from './src/db'

const server = express()


try {
    await connectDB()
    server.listen(process.env.PORT,()=>{
        console.log('server is running on PORT :', process.env.PORT)
    })
} catch (error) {
    console.log('something went wrong', error)
}

server.use(express.json())
server.use(cors())
server.use('/api/v1',appRouter)