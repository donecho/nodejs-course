const RecipeController = {
    index : (req,res) =>{
        return res.json({ msg: "Get all recipes" });
    },
    store : (req,res) =>{
        return res.json({ msg: "Store recipe" });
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