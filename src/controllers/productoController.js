import Producto from "../models/productoModel.js";

export const creatAproduct = async (req, resp) => {
    try {
        //{llama la bbdd y le solicita un producto para crear id}
        const nuevoProducto = req.body; 
        //confirmamos si el producto ya existe antes de crearlo      
        const existe = await Producto.findOne({nombre: nuevoProducto.nombre});

        if (existe) {
            return resp.status(400).json({
                ok: false,
                msg:'El producto ya existe...'
            });
        }

        //Guardamos el producto en MongoDB en una sola línea
        const productoGuardado = await Producto.create(nuevoProducto);

        return resp.status(201).json({
            ok: true,
            msg: 'Producto creado correctamente...',
            producto: productoGuardado
        });
        
    }catch (error){
        console.log(error);
        //llamada a bbdd
        return resp.status(500).json ({
            ok: false,
            msg: 'Error de servidor, póngase en contacto con el administrador...'
        });
    }
};


export const getAllProducts = async (req, resp) => {
    try {
        //llamada a bbdd
        const productos = await Producto.find();

        return resp.status(200).json({
        ok: true,
        msg: 'Recibiendo todos los productos...',
        productos: productos
        });
    }catch (error) {
        //llamada a bbdd
        return resp.status(500).json({
            ok:false,
            msg: 'Error de servidor, póngase en contacto con el admisnitrador...'
        });
    }
};


export const getAProductById = async  (req, resp) => {
    try {
        //llama la bbdd y le solicita un producto por id
        const id = req.params.id;
        const producto = await Producto.findById(id);

        if (!producto) {
        return resp.status(404).json({
            ok: false,
            msg: "No existe un producto con ese ID"
         });
        }

        return resp.status(200).json ({
            ok:true,
            msg:'recibiendo un producto',
            producto: producto
        });
    }catch (error){
        //llamada a bbdd
        return resp.status(500).json ({
            ok:false,
            msg: 'Error de servidor, póngase en contacto con el administrador...'
    
        });
    }    
};


export const updateProduct = async (req, resp)=> {
    try {
        //{id:1, nombre:'producto1', descripcion:'descripción de producto'}
         //{llama la bbdd y le solicita un producto por id}        
        const id = req.params.id;
        const datosNuevos = req.body;

        const productoActualizado = await Producto.findByIdAndUpdate(
            id,
            datosNuevos,
            { new: true }
        );
        if (!productoActualizado) {
            return resp.status(404).json({
                ok: false,
                msg: 'El producto no existe...'
            });
        }

        return resp.status(200).json({
            ok: true,
            msg:'Producto actualizado correctamente...',
            producto: productoActualizado
        });
    }
    catch(error){
        //llamada a bbdd
        console.log(error);
        return resp.status(500).json({
            ok: false,
            msg: 'Error de servidor, póngase en contacto con el administrador...'
        });
    }
};

export const deleteProductById = async (req, resp) => {
    try { 
        //{id:1, nombre:'producto1', descripcion:'descripción de producto'}
        //{llama la bbdd y le solicita un producto por id}
        
        const id = req.params.id;
        const productoEliminado = await Producto.findByIdAndDelete(id);
    
        if (!productoEliminado) {
            return resp.status(404).json({
                ok: false,
                msg:'El producto no existe...'
            });
        }
        return resp.status(200).json ({
            ok: true,
            msg: 'producto eliminado correctamente...',
            producto: productoEliminado
        });
    }
    catch (error){
        console.log(error);
        return resp.status(500).json ({
            ok: false,
            msg:'Error de servidor, póngase en contacto con el administrador...'
        });
    }

};