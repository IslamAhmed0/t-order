import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';
import * as userRepo from '../repositories/user.repository';
import bcrypt from 'bcrypt';

export const signup = async ({ email, password, displayName }: any) => {
    const existing = await userRepo.findByEmail(email);
    if (existing) return { success: false, status: 409, message: 'Email already in use' };

    await userRepo.create({ email, password, displayName });
    return { success: true };
};

export const login = async ({ email, password }: any) => {
    const user = await userRepo.findByEmail(email);
    if (!user) return { success: false, status: 401, message: 'Invalid credentials' };

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return { success: false, status: 401, message: 'Invalid credentials' };

    const payload = { id: user._id, email: user.email, role: user.role };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken({ id: user._id });

    return { success: true, data: { accessToken, refreshToken } };
};

export const refreshToken = async (token: string) => {
    if (!token) return { success: false, status: 400, message: 'No refresh token provided' };

    try {
        const payload: any = verifyRefreshToken(token);
        const user = await userRepo.findById(payload.id);
        if (!user) return { success: false, status: 401, message: 'Invalid refresh token' };

        const newAccess = signAccessToken({ id: user._id, email: user.email, role: user.role });
        return { success: true, data: { accessToken: newAccess } };
    } catch {
        return { success: false, status: 401, message: 'Invalid refresh token' };
    }
};
