import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import * as itemsService from '../services/items.service';
import { AuthRequest } from '../middleware/auth';

export const createItem = async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const result = await itemsService.createItem(req.user.id, req.body);
    return res.status(result.status ?? 400).json(
        result.success ? result.data : { message: result.message }
    );
};

export const getAllItems = async (req: Request, res: Response) => {
    const result = await itemsService.getAllItems();
    return res.status(result.status ?? 400).json(
        result.success ? result.data : { message: result.message }
    );
};

export const updateItem = async (req: AuthRequest, res: Response) => {
    const result = await itemsService.updateItem(req.user.id, req.params.id, req.body);
    return res.status(result.status ?? 400).json(
        result.success ? result.data : { message: result.message }
    );
};

export const deleteItem = async (req: AuthRequest, res: Response) => {
    const result = await itemsService.deleteItem(req.user.id, req.params.id);
    return res.status(result.status ?? 400).json(
        result.success ? { message: 'Item deleted' } : { message: result.message }
    );
};
