const express = require('express')
let morgan = require('morgan')
const app = express(); //function

app.set('views','./views')
app.set('view engine','ejs')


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

app.get('/',(req,res)=>{
    let blogs = [
        {title:'Blog Title 1', intro: 'this is blog intro 1'},
        {title:'Blog Title 2', intro: 'this is blog intro 2'},
        {title:'Blog Title 3', intro: 'this is blog intro 3'}
    ]
    res.render('home',{
        blogs,
        title:"Home"
    })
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

//404 and use method
app.use((req,res)=>{
   res.status(404).render('404',{
        title:"Not Found"
     })
})

app.listen(3000,()=>{
    console.log('app is running on port 3000'); 
})