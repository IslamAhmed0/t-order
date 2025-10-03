import { Router } from 'express';
import * as itemsController from '../controllers/items.controller';
import { authenticate } from '../middleware/auth';
import { createItemValidator } from '../validators/item.validator';

const router = Router();

router.post('/', authenticate, createItemValidator, itemsController.createItem);

router.get('/', itemsController.getAllItems);

router.put('/:id', authenticate, itemsController.updateItem);

router.delete('/:id', authenticate, itemsController.deleteItem);

export default router;
