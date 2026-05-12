var express = require('express');
const { route } = require('./tasks');
var router = express.Router();

let tasks = [
  { id_: 1, name: 'Task 1', description: 'Description of Task 1', duedate: '2024-07-01' },
  { id_: 2, name: 'Task 2', description: 'Description of Task 2', duedate: '2024-07-02' },
  { id_: 3, name: 'Task 3', description: 'Description of Task 3', duedate: '2024-07-03' }
];

router.get('/getTasks', (req, res) => {
  res.json(tasks);
});

router.post('/addTask', (req, res) => {
  const { name, description, duedate } = req.body;
  const newTask = { 
    id_: Math.floor(Math.random() * 1000) + 1,
    name, 
    description, 
    duedate 
};

tasks.push(newTask);
res.json(newTask);
}); 

router.delete('/removeTask/:id', (req, res) => {    
    const taskId = parseInt(req.params.id);     
    tasks = tasks.filter(task => task.id_ !== taskId);
    res.json({ message: `Task with id ${taskId} deleted` });
});


module.exports = router;

