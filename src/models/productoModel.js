// IMPORTACIÓN
import { Schema, model} from "mongoose";

const productoSchema = new Schema({
    nombre: {
      type:String,
      required: true //campo obligatorio  
    },
    descripcion: {
        type: String,
        default: "Sin descricion"// valor por defecto si no se envía 
    }
})

// Nota: Mongoose convertirá automáticamente "Producto" en la colección plural "productos"
const Producto = model("Producto", productoSchema);

// EXPORTACIÓN
export default Producto;