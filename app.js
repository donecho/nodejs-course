const express = require('express')
let morgan = require('morgan')
const mongoose = require('mongoose')
const expressLayouts = require('express-ejs-layouts')
const Blog = require('./models/Blog');

const app = express(); //function

app.use(express.urlencoded({extended:true}));

//db url
let mongoUrl = "mongodb+srv://zinphyothant:test1234@cluster0.6geedsc.mongodb.net/?appName=Cluster0"

mongoose.connect(mongoUrl).then(()=>{
    console.log('Connect to db');
    app.listen(3000,()=>{
        console.log('app is running on port 3000'); 
    })  
}).catch(e=>{
    console.log(e);
    
})

app.set('views','./views')
app.set('view engine','ejs')

//layouts package
app.use(expressLayouts);
app.set('layout','layouts/default')


//custom middleware | This is how to send para and background process
// let logger = (env) =>{
    
//     return (req,res,next) => {
//         if(env === 'dev'){
//             console.log(`${req.method} ${req.originalUrl} --`);
//         }
//         next()
// }};

// app.use(logger('dev'))

//package name - morgan
app.use(morgan('dev'))

//link static css
app.use(express.static('./public'));

//create blog to mongo
app.get('/add-blog',async(req,res)=>{
    let blog = new Blog({
        title : "blog title 3",
        intro : "blog intro 3",
        body : "blog body 3"
    })

    await blog.save();
    res.send('blog saved');
})


app.get('/',async(req,res)=>{
    // let blogs = [
    //     {title:'Blog Title 1', intro: 'this is blog intro 1'},
    //     {title:'Blog Title 2', intro: 'this is blog intro 2'},
    //     {title:'Blog Title 3', intro: 'this is blog intro 3'}
    // ]

    /**Get all blogs */
    let blogs = await Blog.find().sort({createdAt: -1});
    console.log(blogs);
    
    res.render('home',{
        blogs,
        title:"Home"
    })
});

app.post('/blogs',async (req,res) => {
    let {title,intro,body} = req.body;

    let blog = new Blog({
        title,
        intro,
        body
    });

    await blog.save();

    res.redirect('/');
});

app.get('/single-blog',async(req,res)=>{
  
    //single blog
    let blog = await Blog.findById('697b2002acab916f566c350f');
    res.json(blog);
});

app.get('/about',(req,res)=>{
     res.render('about',{
        title:"About",
     })
});


app.use((req,res,next)=>{
    console.log("Second Middleware is running");
    next()
})

app.get('/contact',(req,res)=>{
     res.render('contact',{
        title:"Contact"
     })
});

app.get('/blogs/create',(req,res)=>{
    res.render('blogs/create',{
        title: 'Blog Create'
    })
})

//404 and use method
app.use((req,res)=>{
   res.status(404).render('404',{
        title:"Not Found"
     })
})

