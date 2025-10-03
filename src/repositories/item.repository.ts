import Item, { IItem } from '../models/Item';

export const create = (data: Partial<IItem>) => {
    const item = new Item(data);
    return item.save();
};

export const findAll = () => {
    return Item.find().populate('createdBy', 'displayName email');
};

export const findById = (id: string) => {
    return Item.findById(id);
};

export const update = (id: string, data: Partial<IItem>) => {
    return Item.findByIdAndUpdate(id, data, { new: true });
};

export const remove = (id: string) => {
    return Item.findByIdAndDelete(id);
};
