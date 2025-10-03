import Order, { IOrder } from '../models/Order';

export const create = (data: Partial<IOrder>) => {
    const order = new Order(data);
    return order.save();
};

export const findById = (id: string) => {
    return Order.findById(id);
};

export const findByUserId = (userId: string) => {
    return Order.find({ userId }).populate('itemId');
};

export const findAllWithDetails = () => {
    return Order.find().populate('itemId').populate('userId', 'displayName email');
};

export const update = (id: string, data: Partial<IOrder>) => {
    return Order.findByIdAndUpdate(id, data, { new: true });
};

export const remove = (id: string) => {
    return Order.findByIdAndDelete(id);
};
