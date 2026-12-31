import mongoose from "mongoose"

export const connectDB = async()=>{
await mongoose.connect(`${process.env.MONGODB_CONN}`)
console.log('db connected successfully !!')
}

// can be used for creating separate dbs 
// const mainConnection = mongoose.connection

// export const connectRecipeDB = mainConnection.useDb('recipes')
// export const connectUsersDB = mainConnection.useDb('users')
