const express = require('express')
const app = express(); //function

app.get('/',(req,res)=>{
    res.sendFile('./view/home.html',{root:__dirname})
});

app.get('/about',(req,res)=>{
    res.sendFile('./view/about.html',{root:__dirname})
});

app.get('/contact',(req,res)=>{
    res.sendFile('./view/contact.html',{root:__dirname})
});

//redirect
app.get('/contact-us',(req,res)=>{
    res.redirect('/contact')
});

//404 and use method
app.use((req,res)=>{
    res.status(404);
    res.sendFile('./view/404.html',{root:__dirname});
})

app.listen(3000,()=>{
    console.log('app is running on port 3000'); 
})