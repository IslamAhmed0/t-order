import { Router } from 'express';
import * as ordersController from '../controllers/orders.controller';
import { authenticate, authorizeAdmin } from '../middleware/auth';
import { createOrderValidator, updateOrderStatusValidator } from '../validators/order.validator';

const router = Router();

router.post('/', authenticate, createOrderValidator, ordersController.createOrder);

router.get('/', authenticate, ordersController.getOrders);

router.put(
    '/:id/status',
    authenticate,
    authorizeAdmin,
    updateOrderStatusValidator,
    ordersController.updateOrderStatus
);

router.delete('/:id', authenticate, ordersController.deleteOrder);

export default router;
