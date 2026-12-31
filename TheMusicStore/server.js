import express from 'express'
import { getProductRouter } from './routes/GetProducts.js'
const PORT = 3000
const app = express()

app.use(express.static('public'))
app.use('/api',getProductRouter)
app.listen(PORT,()=>{
    console.log('server is running on',PORT)
})
