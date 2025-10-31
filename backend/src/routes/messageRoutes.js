import express from 'express'
import {getAllContacts, getMessagesByUserId, sendMessage} from '../controllers/messageController.js';
import {protectRoute} from '../middleware/authMiddleware.js';
const router  = express.Router()



router.get('/contacts', protectRoute, getAllContacts)
// router.get('/chats', getChatPartners)
router.get('/:id', protectRoute, getMessagesByUserId)
router.post('/send/:id', protectRoute, sendMessage)

export default router