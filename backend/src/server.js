import express from 'express';
import dotenv from 'dotenv';

import authRoutes from './routes/authRoute.js'
import messagesRoute from './routes/messageRoutes.js'


const app = express();
dotenv.config()
const port = process.env.PORT

app.use('/api/auth', authRoutes)
app.use('/api/messages', messagesRoute)


app.listen(port, () => console.log('Server running on port:' + port));