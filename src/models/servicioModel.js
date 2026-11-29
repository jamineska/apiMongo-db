// IMPORTACIÓN
import { Schema, model } from "mongoose";

const servicioSchema = new Schema({
  nombre: {
    type: String,
    required: true // Campo obligatorio
  },
  descripcion: {
    type: String,
    default: "Sin descripción" // Valor por defecto si no se envía
  }
});

// Nota: Mongoose convertirá automáticamente "Servicio" en la colección plural "servicios"
const Servicio = model("Servicio", servicioSchema);

// EXPORTACIÓN
export default Servicio;
