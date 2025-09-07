const express = require('express');
const app = express();

app.use((req, res, next)=>{
    console.log(`${req.method} ${req.url}`);
    res.status(200);
    next();
})

app.get('/home', (req,res)=>{
    res.status(200);
    res.send('Hello World');
    next();
    
});

app.post('/about', (req,res)=>{
    res.status(200);
    res.send('about page');
    
});




app.listen(3000,()=>{console.log(' click here : http://localhost:3000')});