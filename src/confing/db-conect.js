import mongoose, { connect } from "mongoose";

export async function conectarDb (){
    try{
        await mongoose.connect(process.env.URI);
        console.log("base de datos local conectada correctamente");
    }
    catch (error){
        throw error 
    }
}

