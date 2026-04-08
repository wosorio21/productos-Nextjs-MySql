/* METODO PARA LISTAR TODOS LOS CARDS */

import axios from "axios"
import { conn } from "../libs/db"
import ProductCard from "../components/ProductCard";


///////////////////////////////////////
// LLAMA A CARGAR TODOS LOS PRODUCTOS
//////////////////////////////////////
async function loadProducts(){
    const {data} = await axios.get('http://localhost:3000/api/products') 
    return data;
}
 
////////////////////////////////////////////////////////////////////
//LLAMA A COMPONENTE PRODUCTCARD PARA MOSTRAR TODOS LOS REGISTROS  
////////////////////////////////////////////////////////////////////
async function ProductPage() { 

    const products = await loadProducts();
  
    return <div className="grid gap-4 grid-cols-4 text-black " >
        {products.map( prod => (
            <ProductCard product = {prod} key={prod.id} />
        )
        )}
    </div>
}

export default ProductPage