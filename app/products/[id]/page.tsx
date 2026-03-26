
//METODO PARA MOSTRAR UN SOLO CARDS
import axios from "axios";
import Buttons from "./buttons"

async function loadProduct(productoId){

   const {data} = await axios.get('http://localhost:3000/api/products/' + productoId );
   return data ; 
   }

async function ProductPage({ params }) {
  
    const {id} = await params;

    const prod   = await loadProduct(id) 
    console.log(prod)
  return (
        <section className="flex justify-center items-center">
            <div className="p-6 bg-white text-black">
                <p>Name: {prod.name} </p>
                <p>Price: {prod.price} </p>
                <p>Descripcion: {prod.descripcion} </p>
                <Buttons productId = {prod.id} />
            </div>
        </section> 
    
  );
}

export default ProductPage 