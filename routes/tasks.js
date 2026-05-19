var express = require('express');
var router = express.Router();
var taskSchema = require('../models/task');
const DATABASE = process.env.DATABASE || 'MONGODB';



router.get('/getTask', async (req, res, next) => {
    const db = req.db;
    try {
    if (DATABASE === 'MONGODB') {
        let response = await taskSchema.find({});
        res.status(200).json(response);
    } 
    return res.status(500).json({ error: 'Database not configured' });
    }
    catch (error) {
        console.error('Error fetching tasks:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.post('/addTask', async function (req, res, next) {
    try {
        if (!req.body || !req.body.name || !req.body.description || !req.body.dueDate) {
            return res.status(400).json({
                error: 'Missing required fields'
            });
        }

        if (DATABASE !== 'MONGODB') {
            return res.status(500).json({
                error: 'Database not configured'
            });
        }

        req.body.duedate = new Date(req.body.duedate);

        let task = new taskSchema(req.body);
        let response = await task.save();

        return res.status(200).json(response);

    } catch (error) {
        console.error('Error saving task:', error);
        return res.status(500).json({
            error: error.message
        });
    }
});


router.delete('/removeTask/:id', async function (req, res, next) {    
    const db = req.db;

    if (req.params && req.params.id) {

        let id = req.params.id;

        try {
            
        if (DATABASE === 'MONGODB') {

                await taskSchema.findByIdAndDelete(id);

                return res.status(200).json({
                    message: "Task removed successfully"
                });
            }

        } catch (error) {
            next(error);
        }
    }
});


module.exports = router;
