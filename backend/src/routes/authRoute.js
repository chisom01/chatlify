import express from 'express';
import {signup, login, logout, updateProfile} from '../controllers/authController.js';
import {protectRoute}  from '../middleware/authMiddleware.js';
import {arcjetProjection}  from '../middleware/arcjetMiddleware.js'
const router = express.Router();

router.use(arcjetProjection);

router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);

router.put('/update-profile', protectRoute, updateProfile);

router.get('/check', protectRoute, (req, res) => res.status(200).json(req.user));

export default router