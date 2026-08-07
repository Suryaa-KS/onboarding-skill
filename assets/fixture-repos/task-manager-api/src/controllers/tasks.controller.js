const tasksService = require('../services/tasks.service');

async function listTasks(req, res) {
  const tasks = await tasksService.listForUser(req.user.id);
  res.json(tasks);
}

async function createTask(req, res) {
  const task = await tasksService.create(req.user.id, req.body);
  res.status(201).json(task);
}

async function updateTask(req, res) {
  const task = await tasksService.update(req.params.id, req.body);
  res.json(task);
}

async function deleteTask(req, res) {
  await tasksService.remove(req.params.id);
  res.status(204).send();
}

module.exports = { listTasks, createTask, updateTask, deleteTask };
