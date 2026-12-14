import type { Response } from 'express';

export default function sendResponse(res: Response, statusCode: number, message: string, data?: any) {
    res.status(statusCode).json({
        message,
        data
    })
}