import jwt from 'jsonwebtoken';
import { ENV } from '../lib/env.js';
import User from '../model/userModel.js';




export const protectRoute  = async(req, res, next) => {
         try {
       const token = req.cookies.jwt;
              
             if(!token) return res.status(401).json({msg: 'No token provided '})

                console.log(ENV.JWT_SECRET);
                
            const decoded = jwt.verify(token, ENV.JWT_SECRET)
            if(!decoded) return res.status(402).json({msg: 'Invalid token'})

                // const user = await User.findById(decoded.userId).select('-password')
                // if(!user) return res.status(404).json({msg: 'User not found'});

                req.user = decoded;
                console.log(decoded);
                
                next();
    } catch (err) {
        console.log(err)
        res.status(500).json({msg: 'Internal server error'});
    }
}