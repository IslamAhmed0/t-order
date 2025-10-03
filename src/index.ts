import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db';
import itemRoutes from './routes/items';


import authRoutes from './routes/auth';
import { authenticate } from './middleware/auth';
import User from './models/User';
import orderRoutes from './routes/orders';

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('🚀 API is running');
});

app.use('/auth', authRoutes);
app.use('/items', itemRoutes);
app.use('/orders', orderRoutes);

app.get('/profile', authenticate, async (req: any, res) => {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
});

const PORT = process.env.PORT || 4000;

connectDB().then(() => {
    app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
});
