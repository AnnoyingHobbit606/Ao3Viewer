import mongoose from "mongoose"

export const connectDB = async()=>{
    try {
        const connString= await mongoose.connect(process.env.MONGO_URI);
   //     console.log('MongoDB connected:', connString.connection.host);   --shows connstring for hosting of atlas(web version of mongodb)
    } catch (error) {
        console.log('error: ${error.message}');
        process.exit(1);
    }
}