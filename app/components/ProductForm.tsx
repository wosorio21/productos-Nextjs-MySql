"use client"
import { useEffect, useRef, useState } from "react"
import axios, { Axios } from "axios";
import { useRouter, useParams } from "next/navigation";

function ProductForm() {
    
       const [product, setProduct] = useState({
                     name: "",
                     price: 0, 
                     descripcion: "",
              });

       const [file, setFile] = useState(null);
       const form = useRef(null);
       const router = useRouter();
       const params = useParams();

       console.log(params)

       const handleChange = (e) => {
              setProduct({
                     ...product,
                     [e.target.name]: e.target.value 
              })
       };

       useEffect( () => {
              if(params.id) 
                     {
                      axios.get('/api/products/' + params.id) 
                     .then(res => {
                            setProduct(res.data)
                     }) 
              }
       },[] )

       const handleSubmit = async (e) => {
       e.preventDefault();

       // 1. Siempre preparamos el FormData
       const formData = new FormData();
       formData.append('name', product.name);
       formData.append('price', product.price);
       formData.append('descripcion', product.descripcion);

       // Si hay un archivo seleccionado, lo agregamos
       if (file) {
       formData.append("image", file);
       }

       try {
       if (!params.id) {

              if (!file ) {
                     alert("Por favor, selecciona una imagen. Es obligatoria.");
                     return; // Cortamos la ejecución aquí
              }

       ///////////////////////////////////////////////////////       
       // CREAR: Enviamos FormData
       //////////////////////////////////////////////////////
       const res = await axios.post('/api/products', formData, {
              headers: { 'Content-Type': 'multipart/form-data' }
       });

       console.log("Producto creado:", res);
       } else {
       // EDITAR: ¡Aquí estaba el fallo! También debemos enviar FormData 
       // si queremos que el backend reciba la imagen o los datos procesados igual.
       const res = await axios.put("/api/products/" + params.id, formData, {
              headers: { 'Content-Type': 'multipart/form-data' }
       });
       console.log("Producto actualizado:", res);
       }

       form.current.reset();
       router.push('/products');
       router.refresh();
       } catch (error) {
              console.error("Error en la petición:", error.response?.data || error.message);
       }
       };

    return (

       <div className="flex justufy-center" >
              <form className="bg-white shadow-md rounded-md px-8 pt-6 pb-8 mb-4" onSubmit={handleSubmit} ref = {form}  >
                     <label htmlFor="name" className="block text-gray-800 text-sm font-bold mb-2">Product Name</label>
                     <input 
                            type="text"
                            name="name"  
                            placeholder="name" 
                            onChange={handleChange} 
                            value= {product.name}
                            className="text-black shadow appearance-none border rounded w-full py-2 px-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                            autoFocus
                            />
              
                     <label htmlFor="price" className="block text-gray-800 text-sm font-bold mb-2">Product Price</label>
                     <input 
                            type="text"
                            name="price" 
                            placeholder="00.00" 
                            onChange={handleChange} 
                            value={product.price}
                            className="text-gray-900 shadow appearance-none border rounded w-full py-2 px-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"/>

                     <label htmlFor="name" className="block text-gray-800 text-sm font-bold mb-2">Product Descripcion</label>
                     <textarea 
                            rows={3}  
                            name="descripcion"
                            placeholder="descripcion" 
                            onChange={handleChange}
                            value={product.descripcion}  
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                     

                            <label htmlFor="image" className="block text-gray-800 text-sm font-bold mb-2">Product Image</label>
                            <input 
                            type="file"
                            className="text-black shadow appearance-none border rounded w-full py-2 px-3 mb-4"
                            
                            onChange={(e) => {
                            setFile(e.target.files[0]); //Guardamos el primer archivo seleccionado
                            }}
                     />
                      
                      {file && <img className="w-96 object-contain mx-auto my-4" src={URL.createObjectURL(file) } alt="" /> } 

                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" >
                            {params.id ? "Actualizar Producto" : "Crear Producto"}
                            </button>
              </form>

       </div>
  )
}

export default ProductForm 
