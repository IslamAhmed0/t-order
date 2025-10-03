import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import * as authService from '../services/auth.service';

/**
 * ✅ Signup Controller
 */
export const signup = async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const result = await authService.signup(req.body);

    return res.status(result.status ?? 400).json(
        result.success
            ? { message: 'User created' }
            : { message: result.message }
    );
};

/**
 * ✅ Login Controller
 */
export const login = async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const result = await authService.login(req.body);

    return res.status(result.status ?? 400).json(
        result.success
            ? result.data
            : { message: result.message }
    );
};

/**
 * ✅ Refresh Token Controller
 */
export const refreshToken = async (req: Request, res: Response) => {
    const { refreshToken } = req.body;

    const result = await authService.refreshToken(refreshToken);

    return res.status(result.status ?? 400).json(
        result.success
            ? result.data
            : { message: result.message }
    );
};
