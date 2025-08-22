const Task = require('../models/Task');

// CRUD Methods
//Listing all the tasks
const getTasks = async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
};

//Create the tasks
const createTask = async (req, res) => {
    const {title} = req.body;
    const task = new Task({title});
    await task.save();
    res.status(201).json(task);
};

//Deleting the Task
const deleteTask = async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({message: 'Task deleted Successfully!!'});
};

module.exports = {
    getTasks,
    createTask,
    deleteTask
};