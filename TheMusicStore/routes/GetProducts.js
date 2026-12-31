import express from 'express'

export const getProductRouter = express.Router()

getProductRouter.get('/products',(req,res)=>{
    res.json({message : "all product route"})
})

