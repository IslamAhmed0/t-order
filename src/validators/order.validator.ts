import { body } from 'express-validator';

export const createOrderValidator = [
    body('itemId').notEmpty().withMessage('Item ID is required'),
    body('quantity').isInt({ min: 1 }).withMessage('Quantity must be a positive integer'),
];

export const updateOrderStatusValidator = [
    body('status').notEmpty().withMessage('Status is required'),
];
