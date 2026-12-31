import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
    userId:mongoose.Schema.Types.ObjectId,
    title:{type:String,required:true},
    ingredients:{type:[String],required:true},
    procedure:{type:[String],required:true},
    thumbnail:{type:String,required:true},
    images:{type:[String]},
    rating:{type:Number,min:0,max:5},
    difficulty:{type:String,enum:['Easy','Medium','Hard']},
    prepTime:String
})

export const recipeModel = mongoose.model('Recipe',recipeSchema)