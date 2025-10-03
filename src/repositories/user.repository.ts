import User from '../models/User';

export const findByEmail = (email: string) => User.findOne({ email });
export const findById = (id: string) => User.findById(id);
export const create = (data: any) => {
    const user = new User(data);
    return user.save();
};
