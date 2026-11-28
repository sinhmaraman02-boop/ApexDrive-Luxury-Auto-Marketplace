import { Router } from 'express';
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask,
} from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createTaskSchema, updateTaskSchema } from '../validators/schemas.js';

const router = Router();

router.use(protect);

router.route('/').get(getTasks).post(validate(createTaskSchema), createTask);
router
  .route('/:id')
  .get(getTaskById)
  .put(validate(updateTaskSchema), updateTask)
  .patch(validate(updateTaskSchema), updateTask)
  .delete(deleteTask);

export default router;
