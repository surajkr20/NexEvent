
import mongoose from "mongoose";

export const connectDB = async ( req, res ) =>{
    try {
        mongoose.connect(process.env.MONGO_URI);
        console.log(`NexEvent Database connection stablished successfully..`)
    } catch (error) {
        console.log(`NexEvent database error: ${error}`)
    }
}