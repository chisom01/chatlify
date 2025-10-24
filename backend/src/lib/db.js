import mongoose from 'mongoose'
import {ENV} from './env.js'

export const connectDb = async() => {
         if (!ENV.MONGO_URI) {
        throw new Error('MONGO_URI environment variable is not defined');
    }
 try{
        const conn = await mongoose.connect(ENV.MONGO_URI)
        console.log("MONGODB CONNECTED:", conn.connection.host)
    } catch (err) {
        console.log('Error connecting to MONGODB:', err)
        throw err; 
    }
}