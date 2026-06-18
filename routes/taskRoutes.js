const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { validateTask, validateTaskUpdate } = require('../middleware/validation');

// Protect all routes below this line
router.use(protect);

router.route('/')
  .post(validateTask, createTask)
  .get(getTasks);

router.route('/:id')
  .get(getTask)
  .put(validateTaskUpdate, updateTask)
  .delete(deleteTask);

module.exports = router;
