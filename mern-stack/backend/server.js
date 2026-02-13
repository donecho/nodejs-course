const express = require('express');
require('dotenv').config()
const morgan = require('morgan')
const recipesRoutes = require('./routes/recipes');
const mongoose = require('mongoose');
const cors = require('cors')
const app = express();

const dns = require("node:dns/promises");
// Force public DNS servers
dns.setServers(["1.1.1.1", "8.8.8.8"]);

mongoose.connect(process.env.MONGO_URIL).then(() => {
    console.log('connected to db');
    app.listen(process.env.PORT,() => {
        console.log('app is running on localhost:'+process.env.PORT);
    })
});

app.use(cors());//local development ---warning
app.use(express.json());
app.use(morgan('dev'))

app.get('/', (req,res) => {
    return res.json({hello : 'world'});
});

app.use('/api/recipes',recipesRoutes)