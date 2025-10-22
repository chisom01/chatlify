import mongoose from 'mongoose'

export const connectDb = async() => {
         if (!process.env.MONGO_URI) {
        throw new Error('MONGO_URI environment variable is not defined');
    }
 try{
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log("MONGODB CONNECTED:", conn.connection.host)
    } catch (err) {
        console.log('Error connecting to MONGODB:', err)
        throw err; 
    }
}