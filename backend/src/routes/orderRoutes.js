import { Router } from 'express';
import { createOrder, getMyOrders, getOrderByNumber } from '../controllers/orderController.js';
import { optionalAuth, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createOrderSchema } from '../validators/schemas.js';

const router = Router();

router.post('/', optionalAuth, validate(createOrderSchema), createOrder);
router.get('/', protect, getMyOrders);
router.get('/:orderNumber', protect, getOrderByNumber);

export default router;
