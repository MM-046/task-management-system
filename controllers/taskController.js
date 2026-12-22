const mongoose = require('mongoose');
const Task = require('../models/taskModel');

// Create a new task
exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ message: 'Task created successfully', data: task });
  } catch (error) {
    error.statusCode = 400;
    next(error);
  }
};

// Get all tasks (with status filter, priority filter, search, and sort)
exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, sort } = req.query;
    const query = {};

    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (search) query.title = { $regex: search, $options: 'i' };

    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    if (sort === 'dueDate') sortOption = { dueDate: 1 };

    const tasks = await Task.find(query).sort(sortOption);
    res.status(200).json({ count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
};

// Get a single task by ID
exports.getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid task ID format' });
    }
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.status(200).json({ data: task });
  } catch (error) {
    next(error);
  }
};

// Update a task by ID
exports.updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid task ID format' });
    }
    const task = await Task.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.status(200).json({ message: 'Task updated successfully', data: task });
  } catch (error) {
    error.statusCode = 400;
    next(error);
  }
};

// Delete a task by ID
exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid task ID format' });
    }
    const task = await Task.findByIdAndDelete(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// Get task summary statistics
exports.getTaskStats = async (req, res, next) => {
  try {
    const total = await Task.countDocuments();
    const pending = await Task.countDocuments({ status: 'Pending' });
    const inProgress = await Task.countDocuments({ status: 'In Progress' });
    const completed = await Task.countDocuments({ status: 'Completed' });

    res.status(200).json({ total, pending, inProgress, completed });
  } catch (error) {
    next(error);
  }
};
