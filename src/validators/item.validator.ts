import { body } from 'express-validator';

export const createItemValidator = [
    body('name').notEmpty().withMessage('Item name is required'),
    body('description').notEmpty().withMessage('Description is required'),
];
