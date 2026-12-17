import logger from "#config/logger.js";
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key_please_change_in_production';
const JWT_EXPIRATION = process.env.JWT_EXPIRATION || '1d';

export const jwttoken = {
    sign: (payload) => {
        try {
            const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
            return token;
        } catch (error) {
            logger.error('Failed to authenticate token', error);
            throw new Error('Failed to sign JWT');
        }
    },
    verify: (token) => {
        try {
            const decoded = jwt.verify(token, JWT_SECRET);
            return decoded;  
        } catch (error) {
            logger.error('Failed to verify token', error);
            throw new Error('Failed to verify JWT');
        }
    }
}