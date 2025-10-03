import * as orderRepo from '../repositories/order.repository';
import * as itemRepo from '../repositories/item.repository';
import {Types} from "mongoose";

interface ServiceResult<T = any> {
    success: boolean;
    status: number;
    message?: string;
    data?: T;
}

export const createOrder = async (userId: string, data: any): Promise<ServiceResult> => {
    const item = await itemRepo.findById(data.itemId);
    if (!item) return { success: false, status: 404, message: 'Item not found' };

    const order = await orderRepo.create({
        itemId: data.itemId,
        quantity: data.quantity,
        userId: new Types.ObjectId(userId),
        status: 'pending',
    });

    return { success: true, status: 201, data: order };
};

export const getOrders = async (user: any): Promise<ServiceResult> => {
    let orders;
    if (user.role === 'admin') {
        orders = await orderRepo.findAllWithDetails();
    } else {
        orders = await orderRepo.findByUserId(user.id);
    }
    return { success: true, status: 200, data: orders };
};

export const updateOrderStatus = async (orderId: string, status: string): Promise<ServiceResult> => {
    const order = await orderRepo.findById(orderId);
    if (!order) return { success: false, status: 404, message: 'Order not found' };

    const updated = await orderRepo.update(orderId, { status });
    return { success: true, status: 200, data: updated };
};

export const deleteOrder = async (userId: string, orderId: string): Promise<ServiceResult> => {
    const order = await orderRepo.findById(orderId);
    if (!order) return { success: false, status: 404, message: 'Order not found' };

    if (order.userId.toString() !== userId) {
        return { success: false, status: 403, message: 'Forbidden' };
    }

    await orderRepo.remove(orderId);
    return { success: true, status: 200 };
};
