import express from 'express';
import dotenv from 'dotenv';
import path from 'path';

import authRoutes from './routes/authRoute.js';
import messagesRoute from './routes/messageRoutes.js';
import { connectDb } from './lib/db.js';


const app = express();
const __dirname = path.resolve()
dotenv.config()
const port = process.env.PORT

app.use(express.json());

app.use('/api/auth', authRoutes)
app.use('/api/messages', messagesRoute)

//make ready for deployment

if(process.env.NODE_ENV === 'production'){
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend/dist/index.html"))
    })
}

app.listen(port, () =>{ 
console.log('Server running on port:' + port);
connectDb();
});