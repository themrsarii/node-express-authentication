import mongoose from "mongoose";

export async function connectDB(){
    try{
        await mongoose.connect("mongodb://localhost:27017/authentication")
        console.log("Connected to the database successfully");
    }catch(error){
        console.log("Error connecting to the database: ", error);
        app.exit(1);
    }
}

