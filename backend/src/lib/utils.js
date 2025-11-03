import jwt from 'jsonwebtoken'
import {ENV} from './env.js'

export const generateToken = (userId, res) => {
    if (!ENV.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }
const token = jwt.sign({userId}, ENV.JWT_SECRET, {
    expiresIn: '1h',
});

res.cookie('jwt', token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, //amount of days specified to last
    httpOnly: true, // prevent XSS attacks: cross-site scripting
    sameSite: 'strict', // CSRF attacks
    path: "/",
    secure: ENV.NODE_ENV === 'development' ? false : true,
});

// return token;
}