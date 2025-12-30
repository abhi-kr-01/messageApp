import mongoose from "mongoose";


type ConnectionObject = {
    isConnected? : number
}
// ? - optional that is if connectionObject will return then it comes in number if not null

const connection : ConnectionObject = {}

//db come from distant loc so it's take time 
//we use async 
//when it connect it return something ?
//promise --> which type ? void means anything it will return i don't now it is different from 
// c/c++ from typescript

async function dbConnect(): Promise<void> {

    //check db is already connected or not
    if(connection.isConnected){
        console.log("Already connected to dataBase");
        return
    }
    try{
        const db = await mongoose.connect(process.env.MONGODB_URI || '');

        console.log(db);
        console.log(db.connections[0]);

        connection.isConnected = db.connections[0].readyState

        console.log("DB connected Successfully");
    }catch(err){

        console.log('DB connection failed',err);
        process.exit();

    }
}

export default dbConnect;