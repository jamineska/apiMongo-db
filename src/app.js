
import express from 'express';
import 'dotenv/config'
import mongoose from "mongoose";
import helmet from "helmet";


import serviciosRouter from './router/serviciosRouter.js';
import productosRouter from './router/productosRouter.js'
import { conectarDb } from './confing/db-conect.js';

const app = express();
const port = process.env.PORT || 3000;


//RUTAS
app.use(helmet());
app.use(express.json());
app.use('/api/v1', serviciosRouter)
app.use('/api/v1', productosRouter)



//GET ALL SERVICES <urlBase>/api/v1/productos

conectarDb()
    .then((result) => {
        console.log("Estas conectado"); 
    }).catch((err) => {
        console.log ("Error de conección", err);
    }
);


app.listen(port,() => {
    console.log(`servidor a la escucha del puerto ${port}`);
})