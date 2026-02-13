const Recipe = require("../models/Recipe");

const RecipeController = {
    index : (req,res) =>{
        return res.json({ msg: "Get all recipes" });
    },
    store : async (req,res) =>{
        try{
            const {title,description,ingredients} = req.body;

            const recipe = await Recipe.create({
                title,
                description,
                ingredients
            });
            return res.json(recipe);
        }catch(e) {
            return res.status(400).json({msg:"Invalid Fields"});
        }
    },
    show : (req,res) =>{
        return res.json({ msg: "Get single Recipe" });
    },
    destroy : (req,res) =>{
        return res.json({ msg: "Delete single recipe" });
    },
    update : (req,res) =>{
        return res.json({ msg: "Update single recipe" });
    },

}

module.exports= RecipeController;