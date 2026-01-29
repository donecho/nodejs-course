const mongoose = require('mongoose');

const BlogSchema = mongoose.Schema({
    title: {
        type : String,
        required : true
    },
    intro : {
        type : String,
        requred : true 
    },
    body : {
        type : String,
        requred : true
    },
})

const Blog = mongoose.model('Blog',BlogSchema);

//blohd
module.exports = Blog;