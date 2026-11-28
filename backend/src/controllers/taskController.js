import { Task } from '../models/Task.js';
import { ApiError, asyncHandler } from '../utils/apiError.js';

export const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, category, search } = req.query;

  const filter = {};
  if (req.user.role !== 'admin') {
    filter.user = req.user._id;
  }
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (category) filter.category = category;
  if (search) {
    const regex = new RegExp(String(search).trim(), 'i');
    filter.$or = [{ title: regex }, { description: regex }, { vehicleRef: regex }];
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: tasks.length,
    tasks,
  });
});

export const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    throw new ApiError(404, 'Task not found.');
  }

  if (req.user.role !== 'admin' && task.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Not authorized to access this task.');
  }

  res.status(200).json({
    success: true,
    task,
  });
});

export const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({
    ...req.body,
    user: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: 'Concierge task created.',
    task,
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    throw new ApiError(404, 'Task not found.');
  }

  if (req.user.role !== 'admin' && task.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Not authorized to modify this task.');
  }

  const updatable = ['title', 'description', 'category', 'priority', 'status', 'vehicleRef', 'dueDate'];
  for (const key of updatable) {
    if (req.body[key] !== undefined) {
      task[key] = req.body[key];
    }
  }

  await task.save();

  res.status(200).json({
    success: true,
    message: 'Concierge task updated.',
    task,
  });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    throw new ApiError(404, 'Task not found.');
  }

  if (req.user.role !== 'admin' && task.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Not authorized to delete this task.');
  }

  await task.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Concierge task deleted.',
    deletedId: req.params.id,
  });
});
