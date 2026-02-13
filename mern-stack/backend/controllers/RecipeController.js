const Recipe = require("../models/Recipe");

const RecipeController = {
    //get all api
    index : async (req,res) =>{
        let recipes = await Recipe.find().sort({createdAt:-1});
        return res.json(recipes);
    },

    //post store api //recipe create
    store : async (req,res) =>{
            const {title,description,ingredients} = req.body;

            const recipe = await Recipe.create({
                title,
                description,
                ingredients
            });
            return res.json(recipe);
    },

    //get single recipe
    show : async (req,res) =>{
        try{
            let id = req.params.id;
            let recipe = await Recipe.findById(id);
            return res.json(recipe);
        }catch(e){
            return res.status(404).json({msg:"Recipe not found"});
        }
    },
    destroy : (req,res) =>{
        return res.json({ msg: "Delete single recipe" });
    },
    update : (req,res) =>{
        return res.json({ msg: "Update single recipe" });
    },

}

module.exports= RecipeController;