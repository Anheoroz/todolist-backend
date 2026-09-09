var express = require('express');
var router = express.Router();
var taskSchema = require('../models/task');
const DATABASE = process.env.DATABASE || 'MONGODB';



async function getTasksHandler(req, res, next) {
    try {
        if (DATABASE === 'MONGODB') {
            let response = await taskSchema.find({});
            return res.status(200).json(response);
        }

        return res.status(500).json({ error: 'Database not configured' });
    }
    catch (error) {
        console.error('Error fetching tasks:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

router.get('/getTask', getTasksHandler);
router.get('/getTasks', getTasksHandler);

router.get('/getTask/:id', async function (req, res, next) {
    try {
        console.log("ID RECIBIDO:", req.params.id);

        if (DATABASE !== 'MONGODB') {
            return res.status(500).json({
                error: 'Database not configured'
            });
        }

        const task = await taskSchema.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        return res.status(200).json(task);

    } catch (error) {
        return res.status(400).json({
            error: 'Invalid task ID'
        });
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

        req.body.dueDate = new Date(req.body.dueDate);

        console.log("BODY RECIBIDO:");
        console.log(req.body);
        console.log("TIPO dueDate:", typeof req.body.dueDate);

        let task = new taskSchema(req.body);
        let response = await task.save();

        return res.status(200).json(response);

    }
    catch (error) {
    console.error("ERROR COMPLETO:");
    console.error(error);
    if (error.errors) {
    Object.keys(error.errors).forEach(key => {
        console.log("CAMPO:", key);
        console.log(error.errors[key]);
    });
}

    return res.status(500).json({
        message: error.message,
        errors: error.errors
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

router.put('/updateTask/:id', async function (req, res, next) {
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

        req.body.dueDate = new Date(req.body.dueDate);

        const task = await taskSchema.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                description: req.body.description,
                dueDate: req.body.dueDate
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        return res.status(200).json(task);

    } catch (error) {
        console.error('Error updating task:', error);

        return res.status(400).json({
            error: 'Invalid task ID or data'
        });
    }
});


module.exports = router;
