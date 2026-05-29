var express = require('express');
const { route } = require('./tasks');
var router = express.Router();
var GoalSchema = require('../models/goal');
const DATABASE = process.env.DATABASE || 'MONGODB';


router.get('/getGoals', async (req, res, next) => {
    try {
        if (DATABASE === 'MONGODB') {
            let response = await GoalSchema.find({});
            return res.status(200).json(response);
        }

        return res.status(500).json({ error: 'Database not configured' });
    }
    catch (error) {
        console.error('Error fetching goals:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

router.post('/addGoal', async function (req, res, next) {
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

        let goal = new GoalSchema(req.body);
        let response = await goal.save();

        return res.status(200).json(response);

    } catch (error) {
        console.error('Error saving goal:', error);
        return res.status(500).json({
            error: error.message
        });
    }
});


router.delete('/removeGoal/:id', async function (req, res, next) {    
    const db = req.db;

    if (req.params && req.params.id) {

        let id = req.params.id;

        try {
            
        if (DATABASE === 'MONGODB') {

                await GoalSchema.findByIdAndDelete(id);

                return res.status(200).json({
                    message: "Goal removed successfully"
                });
            }

        } catch (error) {
            next(error);
        }
    }
});


module.exports = router;