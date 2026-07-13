const Task = require('../models/Task');

let memoryTasks = [];

const getTasks = async (req, res, next) => {
  try {
    if (process.env.MONGODB_URI) {
      const tasks = await Task.find().sort({ createdAt: -1 });
      return res.json(tasks);
    }

    return res.json(memoryTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, status = 'pending' } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required' });
    }

    if (process.env.MONGODB_URI) {
      const task = await Task.create({ title, description, status });
      return res.status(201).json(task);
    }

    const task = {
      _id: `${Date.now()}`,
      title,
      description,
      status,
      createdAt: new Date().toISOString(),
    };

    memoryTasks.unshift(task);
    return res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    if (process.env.MONGODB_URI) {
      const updatedTask = await Task.findByIdAndUpdate(
        id,
        { title, description, status },
        { new: true, runValidators: true }
      );

      if (!updatedTask) {
        return res.status(404).json({ message: 'Task not found' });
      }

      return res.json(updatedTask);
    }

    const taskIndex = memoryTasks.findIndex((task) => task._id === id);
    if (taskIndex === -1) {
      return res.status(404).json({ message: 'Task not found' });
    }

    memoryTasks[taskIndex] = {
      ...memoryTasks[taskIndex],
      title: title || memoryTasks[taskIndex].title,
      description: description ?? memoryTasks[taskIndex].description,
      status: status || memoryTasks[taskIndex].status,
    };

    return res.json(memoryTasks[taskIndex]);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (process.env.MONGODB_URI) {
      const deletedTask = await Task.findByIdAndDelete(id);
      if (!deletedTask) {
        return res.status(404).json({ message: 'Task not found' });
      }

      return res.status(204).send();
    }

    const taskIndex = memoryTasks.findIndex((task) => task._id === id);
    if (taskIndex === -1) {
      return res.status(404).json({ message: 'Task not found' });
    }

    memoryTasks.splice(taskIndex, 1);
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
