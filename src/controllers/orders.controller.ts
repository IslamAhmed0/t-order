import { Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthRequest } from '../middleware/auth';
import * as ordersService from '../services/orders.service';

export const createOrder = async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const result = await ordersService.createOrder(req.user.id, req.body);
    return res.status(result.status ?? 400).json(
        result.success ? result.data : { message: result.message }
    );
};

export const getOrders = async (req: AuthRequest, res: Response) => {
    const result = await ordersService.getOrders(req.user);
    return res.status(result.status ?? 400).json(
        result.success ? result.data : { message: result.message }
    );
};

export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
    const result = await ordersService.updateOrderStatus(req.params.id, req.body.status);
    return res.status(result.status ?? 400).json(
        result.success ? result.data : { message: result.message }
    );
};

export const deleteOrder = async (req: AuthRequest, res: Response) => {
    const result = await ordersService.deleteOrder(req.user.id, req.params.id);
    return res.status(result.status ?? 400).json(
        result.success ? { message: 'Order deleted' } : { message: result.message }
    );
};
