import jwt, { SignOptions, Secret } from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const ACCESS_SECRET: Secret = process.env.ACCESS_TOKEN_SECRET || 'access_secret_key';
const REFRESH_SECRET: Secret = process.env.REFRESH_TOKEN_SECRET || 'refresh_secret_key';

const ACCESS_EXPIRES_IN = process.env.ACCESS_TOKEN_EXPIRES_IN || '15m';
const REFRESH_EXPIRES_IN = process.env.REFRESH_TOKEN_EXPIRES_IN || '7d';

export const signAccessToken = (payload: object): string => {
    const options: SignOptions = { expiresIn: ACCESS_EXPIRES_IN as any };
    return jwt.sign(payload, ACCESS_SECRET, options);
};

export const signRefreshToken = (payload: object): string => {
    const options: SignOptions = { expiresIn: REFRESH_EXPIRES_IN as any };
    return jwt.sign(payload, REFRESH_SECRET, options);
};

export const verifyAccessToken = (token: string) => {
    return jwt.verify(token, ACCESS_SECRET);
};

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, REFRESH_SECRET);
};
