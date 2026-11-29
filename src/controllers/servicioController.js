import Servicio from "../models/servicioModel.js";

export const creatAService = async (req, resp) => {
    try {      
        //{llama la bbdd y le solicita un servicio para crear id}
        const nuevoServicio = req.body;
        const existe = await Servicio.findOne({nombre: nuevoServicio.nombre});
        
        if (existe) {
            return resp.status(400).json({ //400 para datos duplicados
                ok: false,
                msg: "El servicio ya existe..."
            });
        }
        const servicioGuardado = await (new Servicio(nuevoServicio)).save();

        return resp.status(201).json({
            ok: true,
            msg: "Servicio creado correctamente...",
            servicio: servicioGuardado
        });
    } catch (error){
            //llamada a bbdd
        console.log(error);
        resp.status(500).json({
            ok: true,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};


export const getAllServices = async (req, resp) => {
    try {
        //llamada a bbdd
        //Operaciones CRUD básicas con Mongoose. (mirar documentación)
        const todos = await Servicio.find();      
        resp.status(200).json({
            ok: true,
            msg: "Reecibiendo servicios...",
            servicio: todos
        });
        //throw: error
    } catch (error) {
        //llamada a bbdd
        console.log(error);
        resp.status(500).json({
            ok: true,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};


export const getAServiceById = async (req, resp) => {
    try {
        //llama la bbdd y le solicita un servicio por id
        console.log(req.params.id);
        const id = req.params.id;
        const servicio = await Servicio.FindById(id);

        if (!servicio) {
        return resp.status(404).json({
        ok: false,
        msg: "No existe un servicio con ese ID"
      });
    }        
        resp.status(200).json({
            ok: true,
            msg: "recibiendo un servicio...",
            servicio: servicio //se puede omitir la respuesta "servicio", pues ya queda inmplicito.
        });
    } catch (error) {
        //llamada a bbdd
        console.log(error);
        resp.status(500).json({
            ok: true,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};


export const updateService = async (req, resp) => {
    try {
        //{id:1, nombre:'servicio1', descripcion:'descripción de servicio'}
        //{llama la bbdd y le solicita un servicio por id}
        const id = req.params.id;
        const datosNuevos = req.body;
        const servicioActualizado = await Servicio.findByIdAndUpdate (
            id,
            datosNuevos, //se actualizara tanto nombre como descripcion de forma dinámica.
            { new: true } //  Devuelve el documento YA modificado (por defecto devuelve el antiguo)
        );
        console.log("Servicio actualizado:" , servicioActualizado);
        
        //comprobando resultado
        /*Si MongoDB no encuentra ese ID, findByIdAndUpdate devuelve null. El signo ! convierte ese null en verdadero y devuelve el error 404 ("El servicio no existe"). */
        if (!servicioActualizado) {
        return resp.status(404).json({
        ok: false,
        msg: "El servicio no existe..."
        });
        }
        
        /*Si sí lo encuentra y actualiza, servicioActualizado tiene los datos del objeto, se salta el if y devuelve el 200 con el servicio actualizado. */
        return resp.status(200).json({
        ok: true,
        msg: "Servicio actualizado",
        servicio: servicioActualizado
        });


    } catch (error){
            //llamada a bbdd
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error al actualizar, pongase en contacto con el administrador..."
        });
    }
};

export const deleteServicioById = async (req, resp) => {
    try {
        //{id:1, nombre:'servicio1', descripcion:'descripción de servicio'}
        //{llama la bbdd y le solicita un servicio por id}

        //const servicioEliminado = await Servicio.findByIdAndDelete(req.params.id); o:
        const id = req.params.id;
        const servicioEliminado = await Servicio.findByIdAndDelete(id);
        console.log("Servicio eliminado:", servicioEliminado);
        
        if (!servicioEliminado) {
            return resp.status(404).json({
                ok: false,
                msg: "El servicio no existe..."
            });
        }

        return resp.status(200).json({
            ok: true,
            msg:"Servicio eliminado correctamente",
            servicio: servicioEliminado
        });                
    } catch (error) {
        //llamada a bbdd
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error al eliminar, pongase en contacto con el administrador..."
        });
    }
};