import { Schema, model, Document, Types } from 'mongoose';

export interface IOrder extends Document {
    itemId: Types.ObjectId;
    quantity: number;
    userId: Types.ObjectId;
    status: string;
}

const OrderSchema = new Schema<IOrder>({
    itemId: { type: Schema.Types.ObjectId, ref: 'Item', required: true },
    quantity: { type: Number, required: true, min: 1 },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, default: 'pending' }
}, { timestamps: true });

export default model<IOrder>('Order', OrderSchema);
