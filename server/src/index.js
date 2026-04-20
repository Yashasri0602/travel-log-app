require('dotenv').config();

const cors = require('cors');
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const routes = require('./api/routes.js')

const middlewares = require('./middleware')

const app = express();
app.use(morgan('common'))
app.use(helmet())
app.use(cors({
    origin: process.env.CORS_ORIGIN,
}))
app.use(express.json())

app.get('/', (req,res) => {
    res.json({message : "Hello World"})
})

app.use('/api/logs', routes)

app.use(middlewares.notFound)

app.use(middlewares.errorHandler)

const port = process.env.PORT || 1337;

const connectDB = async () => {
    try {
        console.log(`the mongoDB URI is : ${process.env.DATABASE_URL}`)
        const connect = mongoose.connect('mongodb://localhost:27017/travel-log');
        console.log("Database connected");
    }catch(err){
        console.error(`Error: ${err.message}`);
        process.exit(1);
    }
}

connectDB()

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`)
})
