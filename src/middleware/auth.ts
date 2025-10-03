import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt';

export interface AuthRequest extends Request {
    user?: any;
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    const header = req.headers['authorization'];
    if (!header) return res.status(401).json({ message: 'No token provided' });

    const parts = header.split(' ');
    if (parts.length !== 2) return res.status(401).json({ message: 'Invalid token format' });

    const token = parts[1];
    try {
        const payload = verifyAccessToken(token) as any;
        req.user = payload;
        next();
    } catch {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};

export const authorizeAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden - admin only' });
    next();
};
