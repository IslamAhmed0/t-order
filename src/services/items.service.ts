import * as itemRepo from '../repositories/item.repository';

interface ServiceResult<T = any> {
    success: boolean;
    status: number;
    message?: string;
    data?: T;
}

export const createItem = async (userId: string, data: any): Promise<ServiceResult> => {
    const item = await itemRepo.create({ ...data, createdBy: userId });
    return { success: true, status: 201, data: item };
};

export const getAllItems = async (): Promise<ServiceResult> => {
    const items = await itemRepo.findAll();
    return { success: true, status: 200, data: items };
};

export const updateItem = async (userId: string, itemId: string, data: any): Promise<ServiceResult> => {
    const item = await itemRepo.findById(itemId);
    if (!item) return { success: false, status: 404, message: 'Item not found' };

    if (item.createdBy.toString() !== userId) {
        return { success: false, status: 403, message: 'Forbidden' };
    }

    const updated = await itemRepo.update(itemId, data);
    return { success: true, status: 200, data: updated };
};

export const deleteItem = async (userId: string, itemId: string): Promise<ServiceResult> => {
    const item = await itemRepo.findById(itemId);
    if (!item) return { success: false, status: 404, message: 'Item not found' };

    if (item.createdBy.toString() !== userId) {
        return { success: false, status: 403, message: 'Forbidden' };
    }

    await itemRepo.remove(itemId);
    return { success: true, status: 200 };
};
