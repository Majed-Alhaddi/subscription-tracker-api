import jwt from 'jsonwebtoken';

import { JWT_SECRET } from '../config/env.js';
import User from '../models/user.model.js';
import RevokedToken from '../models/revoked-token.model.js';
import { hashToken } from '../utils/token.js';

const authorize = async (req, res, next) => {
    try {
        let token = req.headers.authorization;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
        } catch {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const tokenHash = hashToken(token);
        const revokedToken = await RevokedToken.exists({ tokenHash });
        if (revokedToken) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        // const user = await User.findById(decoded.userId).select('-password');
        const user = await User.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        req.user = user;
        req.authToken = {
            hash: tokenHash,
            expiresAt: new Date(decoded.exp * 1000),
        };
        next();


    } catch (error) {
        next(error);
    }
}


export default authorize;