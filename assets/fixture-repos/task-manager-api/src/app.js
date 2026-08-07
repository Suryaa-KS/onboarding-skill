const express = require('express');
const tasksRoutes = require('./routes/tasks.routes');
const authRoutes = require('./routes/auth.routes');

const app = express();

app.use(express.json());
app.use('/auth', authRoutes);
app.use('/tasks', tasksRoutes);

module.exports = app;
