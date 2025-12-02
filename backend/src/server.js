import express from "express";
import { ENV } from "./config/env.js";
/*import {db} from './config/db.js'
import {inventarioGeneral} from "./db/schema.js"
import { and, eq } from "drizzle-orm";*/


const app = express();
const PORT = ENV.PORT || 5001 ;

app.use(express.json())

app.get("/api/health", (req,res) => {
    res.status(200).json({success: true})
});

/*PROCESO PARA NUEVOS INVENTARIOS 

app.post("/api/registros", async (req, res) =>{
    try {
        const{username, ciudad, localidad, mes, totalR, created_at} = req.body;

        if(!username || !ciudad || !localidad){
            return res.status(400).json({error: "No cargado"});
        }

        const nuevoRegistro= await db
        .insert(inventarioGeneral)
        .values({
            username, 
            ciudad, 
            localidad, 
            mes, 
            totalR, 
            created_at
        }).returning();

        res.status(201).json(nuevoRegistro[0]);      
        
    } catch (error) {
        console.log("Error agregar nuevo registro", error);
        res.status(500).json({error:"Busca el error"});
    }
})

app. delete("/api/registros/:id/:mes" , async(req,res) =>{
    try{
        const {id,mes} = req.params

        await db
        .delete(inventariosR)
        .where(
            and(eq(inventariosR.id,Number(id)), eq(inventariosR.mes,mes))
        )

        res.status(200).json({message: "Registro Eliminado"});
    }
    catch (error) {
        console.log("Error al borrar registro", error);
        res.status(500).json({error:"Busca el error"});
    }
})
*/

app.listen(PORT, () => {
    console.log("Sevidor Conectado PORT:", PORT);
});