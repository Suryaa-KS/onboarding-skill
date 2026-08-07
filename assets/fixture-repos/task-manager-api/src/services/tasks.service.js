const Task = require('../models/task.model');

async function listForUser(userId) {
  return Task.find({ assignee: userId });
}

async function create(userId, data) {
  return Task.create({ ...data, assignee: userId });
}

async function update(taskId, data) {
  return Task.findByIdAndUpdate(taskId, data, { new: true });
}

async function remove(taskId) {
  return Task.findByIdAndDelete(taskId);
}

module.exports = { listForUser, create, update, remove };
