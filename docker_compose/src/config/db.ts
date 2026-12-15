import mongoose from 'mongoose'
import env from './env.js'

export const connectToDb = async () => {
    
    try {
        
        await mongoose.connect(env.MONGO_URI);
        console.log("Connected to db");
        
    } catch (error) {
        console.log("Failed to connect", error)
        console.log("Shutting down server");
        process.exit(1);
    }
}