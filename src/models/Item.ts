import { Schema, model, Document, Types } from 'mongoose';

export interface IItem extends Document {
    name: string;
    description: string;
    createdBy: Types.ObjectId;
}

const ItemSchema = new Schema<IItem>({
    name: { type: String, required: true },
    description: { type: String, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default model<IItem>('Item', ItemSchema);
