const express= require('express');
const router = express.Router();
const logEntry = require('../model/logEntry')

router.get('/', async (req,res, next) => {
    try{
        const entries = await logEntry.find();
        res.json(entries);
    }catch(e){
        next(e)
    }
})

router.post('/', async (req, res, next) => {
    try{
        const LogEntry = new logEntry(req.body);
        const createdEntry = await LogEntry.save();
        res.status(200).json(createdEntry);
    }catch(err){
        if (err.name == 'ValidationError'){
            res.status(422)
        }
        next(err);
    }
})



module.exports = router;