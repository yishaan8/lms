import mongoose from "mongoose";

mongoose.set("strictQuery",false)

const connectiontoDB =async()=>{
    try{
        const{connection}= await mongoose.connect(
        process.env.MONGO_URL 

    )
    if(connection){
        console.log("connected to MongoDB:");
    }
    }catch(e){
        console.log(e)
        process.exit(1);
    }
}

export default connectiontoDB