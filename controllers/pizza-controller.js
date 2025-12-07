const {db}=require('../config/db-conection');

const getPizzas = async (req,res) => {
    // Las funciones GET en tu proyecto usan nombres en minúsculas (getpizzas)
    const response= await db.any('SELECT * FROM pizzas;') 
    res.json(response);
}

const getPizzasById = async (req,res) => {
    const piz_id=req.params.id;
    
    const response= await db.any('SELECT * FROM pizzas WHERE piz_id=$1;', piz_id) 
    res.json(response);
}

const createPizza = async (req,res) => {

    const {piz_name, piz_des, piz_state}=req.body; 
    
    try{
    
        const response= await db.none(`
            INSERT INTO pizzas(piz_name, piz_des, piz_state) 
            VALUES ($1, $2, $3);`,
            [piz_name, piz_des, piz_state]
        )
        // Respuesta de éxito consistente con tu código anterior
        res.json({
            message: 'Pizza creada correctamente'
        }); 
    }catch(error){
        console.error("Error al crear la pizza:", error);
        res.status(500).json({error: "Error interno del servidor al crear la pizza"});
    }   
}

const updatePizza = async (req,res) => {
    const {piz_name, piz_des, piz_state} = req.body;
    
    try{
        const response = await db.one(`
            UPDATE pizzas 
            SET piz_name=$2, piz_des=$3, piz_state=$4 
            WHERE piz_id=$1 RETURNING *;`,
            [piz_id, piz_name, piz_des, piz_state]
        )
        res.json({
            message: 'Pizza actualizada con éxito',
            body: {
                pizza: response // Devuelve el objeto de la pizza actualizada
            }
        });
    }catch(error){
        console.error("Error al actualizar la pizza:", error);
        // Si no se encuentra la pizza, pg-promise lanza un error 'NoData'
        res.status(404).json({
            message: 'Error al actualizar la pizza (Pizza no encontrada o error de DB)',
            error: error.message
        });
    }   
}

const deletePizza = async (req,res) => {
    const piz_id=req.params.id; 
    try{
        const response= await db.result('DELETE FROM pizzas WHERE piz_id=$1;', piz_id)
        if(response.rowCount===0){
            res.status(404).json({message: 'Pizza no encontrada'});
        }
        else{
            res.json({message: 'Pizza eliminada correctamente'});
        }
    }catch(error){
        console.error("Error al eliminar la pizza:", error);
        res.status(500).json({error: "Error interno del servidor al eliminar la pizza"});
    }
}


module.exports={
    getPizzas,
    getPizzasById,
    createPizza,
    updatePizza,
    deletePizza
};