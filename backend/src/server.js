import express from 'express';
import {ENV} from './lib/env.js'
import { app, server } from './lib/socket.js';
import cookieParser from 'cookie-parser';
import path from 'path';
import cors from 'cors'

import authRoutes from './routes/authRoute.js';
import messagesRoute from './routes/messageRoutes.js';
import { connectDb } from './lib/db.js';




const __dirname = path.resolve()

const port = ENV.PORT

app.use(express.json({limit: "5mb"}));
app.use(cors({origin: ENV.CLIENT_URL, credentials:true, allowedHeaders: ["Content-Type", "Authorization"]}));
app.use(cookieParser());

app.use('/api/auth', authRoutes)
app.use('/api/messages', messagesRoute)

//make ready for deployment

if(ENV.NODE_ENV === 'production'){
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend/dist/index.html"))
    })
}
connectDb();
server.listen(port, () =>{ 
console.log('Server running on port:' + port);

});