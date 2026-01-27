const express = require('express')
const app = express(); //function

app.set('views','./views')
app.set('view engine','ejs')

app.get('/',(req,res)=>{
    let blogs = [
        {title:'Blog Title 1', intro: 'this is blog intro 1'},
        {title:'Blog Title 2', intro: 'this is blog intro 2'},
         {title:'Blog Title 3', intro: 'this is blog intro 3'}
    ]
    res.render('home',{
        name: 'Zin Phyo Thant',
        blogs
    })
});

app.get('/about',(req,res)=>{
     res.render('about')
});

app.get('/contact',(req,res)=>{
     res.render('contact')
});

//404 and use method
app.use((req,res)=>{
   res.status(404).render('404')
})

app.listen(3000,()=>{
    console.log('app is running on port 3000'); 
})