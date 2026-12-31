import { Request, Response } from "express";
import { recipeModel } from "../models/recipeModel";

const getAllRecipes = async (req: Request, res: Response) => {
    const userId = typeof req.query.userId === "string" ? req.query.userId : undefined;
  try {
    const allRecipes = await recipeModel.aggregate([
      ...(userId ? [{ $match: { userId } }] : []),
      { $project: { title: 1, thumbnail: 1, prepTime: 1, difficulty: 1 } },
    ]);
    res.status(200).json(allRecipes);
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "error in fetching recipes" });
  }
};

const getSingleRecipe = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const recipe = await recipeModel.findOne({ _id:id });
    res.status(200).json(recipe);
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "error in fetching recipe" });
  }
};

const createRecipe = async(req:Request,res:Response)=>{
    try{
    const createdRecipe = await recipeModel.insertOne(req.body)
    res.status(200).json(createdRecipe)
    }
    catch(err){
        res.send(400).json({err})
    }
}

export { getAllRecipes, getSingleRecipe,createRecipe };
