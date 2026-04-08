/////////////////////////////////////////
//MUESTRA UN SOLO CARD
/////////////////////////////////////////

import axios from "axios";
import Buttons from "./buttons"

//////////////////////////////////////////
//TRAE UN SOLO REGISTRO
/////////////////////////////////////////
async function loadProduct(productoId){

   const {data} = await axios.get('http://localhost:3000/api/products/' + productoId );
   return data ; 
   }


/////////////////////////////////////////////////
//RETORNA EL FORMULARIO CON EL REGISTRO CARGADO
/////////////////////////////////////////////////
async function ProductPage({ params }) {
  
    const {id} = await params;
    const prod   = await loadProduct(id) 
    console.log(prod)
  return (
        <section className="flex justify-center items-center h-[calc(100vh-10rem)]">
            
            <div className="w-4/6 h-3/5 flex justify-center">

                <div className="p-6 bg-white text-black w-1/3">
                    <h3 className="text-2xl font-bold mb-3">{prod.name}</h3>
                    <h4 className="text-4xl font-bold">{prod.price}$ </h4>
                    <p className="text-slate-700">{prod.descripcion} </p>
                    <Buttons productId = {prod.id}  />
                </div>

                    <img src= {prod.image} className="w-1/3" alt=""/>
                

            </div>

        </section> 
    
  );
}

export default ProductPage 
