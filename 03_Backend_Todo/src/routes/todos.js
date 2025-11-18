const express = require('express');
const { readTodos, writeTodos, nextId } = require('../store');

const router = express.Router();

function validateCreate(body) {
  const errors = [];
  if (typeof body.title !== 'string' || body.title.trim().length === 0) {
    errors.push('title must be a non-empty string');
  }
  if (body.completed !== undefined && typeof body.completed !== 'boolean') {
    errors.push('completed must be a boolean');
  }
  return errors;
}

function validateUpdate(body) {
  const errors = [];
  if (!('title' in body) && !('completed' in body)) {
    errors.push('at least one of title or completed must be provided');
  }
  if ('title' in body && (typeof body.title !== 'string' || body.title.trim().length === 0)) {
    errors.push('title must be a non-empty string');
  }
  if ('completed' in body && typeof body.completed !== 'boolean') {
    errors.push('completed must be a boolean');
  }
  return errors;
}

// GET /todos -> all todos
router.get('/', async (req, res, next) => {
  try {
    const todos = await readTodos();
    res.json(todos);
  } catch (e) {
    next(e);
  }
});

// POST /todos -> create todo
router.post('/', async (req, res, next) => {
  try {
    const errors = validateCreate(req.body || {});
    if (errors.length) return res.status(400).json({ errors });

    const todos = await readTodos();
    const todo = {
      id: nextId(todos),
      title: req.body.title.trim(),
      completed: Boolean(req.body.completed) || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    todos.push(todo);
    await writeTodos(todos);
    res.status(201).location(`/todos/${todo.id}`).json(todo);
  } catch (e) {
    next(e);
  }
});

// PUT /todos/:id -> update todo
router.put('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'invalid id' });

    const errors = validateUpdate(req.body || {});
    if (errors.length) return res.status(400).json({ errors });

    const todos = await readTodos();
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) return res.status(404).json({ error: 'todo not found' });

    const current = todos[idx];
    const updated = { ...current };
    if ('title' in req.body) updated.title = req.body.title.trim();
    if ('completed' in req.body) updated.completed = req.body.completed;
    updated.updatedAt = new Date().toISOString();

    todos[idx] = updated;
    await writeTodos(todos);
    res.json(updated);
  } catch (e) {
    next(e);
  }
});

// DELETE /todos/:id -> delete todo
router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'invalid id' });

    const todos = await readTodos();
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) return res.status(404).json({ error: 'todo not found' });

    const [removed] = todos.splice(idx, 1);
    await writeTodos(todos);
    res.status(204).send();
  } catch (e) {
    next(e);
  }
});

module.exports = router;
