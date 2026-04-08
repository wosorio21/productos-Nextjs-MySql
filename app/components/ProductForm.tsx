"use client"
import { useEffect, useRef, useState } from "react"
import axios from "axios";
import { useRouter, useParams } from "next/navigation";

function ProductForm() {
    
    //Almacena los datos
    const [product, setProduct] = useState({
        name: "",
        price: 0, 
        descripcion: "",
    });

    //Almacena la imagen seleccionada (dato binario)
    const [file, setFile] = useState(null);
    
    //REFERENCIAS Y HOOKS: Control del DOM, navegación y parámetros de URL
    const form = useRef(null); // Permite manipular el elemento <form> directamente
    const router = useRouter(); // Para redireccionar al usuario
    const params = useParams(); // Para detectar si estamos editando (si existe params.id)

    //Sincroniza los inputs de texto con el estado 'product'
    const handleChange = (e) => {
        setProduct({
            ...product, // Copia el estado anterior
            [e.target.name]: e.target.value // Actualiza solo el campo que cambió
        })
    };

    //(EDICIÓN): Si hay un ID en la URL, trae los datos de la DB
    useEffect(() => {
        if (params.id) {
            axios.get('/api/products/' + params.id) 
                .then(res => {
                    setProduct(res.data); // Rellena el form con los datos del producto existente
                }) 
        }
    }, []); // Se ejecuta solo una vez al montar el componente

    ////////////////////////////////////////////////////////////////
    //ENVÍO DEL FORMULARIO: Procesa la creación o actualización
    ////////////////////////////////////////////////////////////////
    const handleSubmit = async (e) => {
        e.preventDefault(); //Evita que la página se recargue

        //(FormData): Necesario para enviar archivos e imágenes
        const formData = new FormData();
        formData.append('name', product.name);
        formData.append('price', product.price);
        formData.append('descripcion', product.descripcion);

        // Si el usuario eligió una imagen, la adjuntamos al paquete
        if (file) {
            formData.append("image", file);
        }

        try {
            // CASO A: CREAR NUEVO PRODUCTO
            if (!params.id) {
                // Validación: La imagen es obligatoria solo al crear
                if (!file) {
                    alert("Por favor, selecciona una imagen. Es obligatoria.");
                    return; 
                }

                const res = await axios.post('/api/products', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' } // Indica al servidor que enviamos un archivo
                });
                console.log("Producto creado:", res);

            // CASO B: ACTUALIZAR PRODUCTO EXISTENTE
            } else { 
                const res = await axios.put("/api/products/" + params.id, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                console.log("Producto actualizado:", res);
            }

            //FINALIZACIÓN: Limpia el form y refresca la vista de la lista
            form.current.reset();
            router.push('/products'); // Redirige a la lista de productos
            router.refresh(); // Actualiza los datos de la página destino
            
        } catch (error) {

          // 1. Intentamos obtener el mensaje que escribiste en el Router
            const mensajeDelServidor = error.response?.data?.message;
            
            // 2. Si existe ese mensaje, lo mostramos en un alert
            if (mensajeDelServidor) {
                alert("Atención: " + mensajeDelServidor);
            } else {
                // Si es un error de conexión o algo más grave
                alert("Ocurrió un error inesperado: " + error.message);
            }
            
            console.error("Detalle técnico del error:", error);            
        }
    };

    return (
        <div className="flex justify-center">
            <form className="bg-white shadow-md rounded-md px-8 pt-6 pb-8 mb-4" onSubmit={handleSubmit} ref={form}>
                
                {/* Campo: Nombre */}
                <label htmlFor="name" className="block text-gray-800 text-sm font-bold mb-2">Product Name</label>
                <input 
                    type="text"
                    name="name"  
                    placeholder="name" 
                    onChange={handleChange} 
                    value={product.name}
                    className="text-black shadow appearance-none border rounded w-full py-2 px-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    autoFocus
                />
              
                {/* Campo: Precio */}
                <label htmlFor="price" className="block text-gray-800 text-sm font-bold mb-2">Product Price</label>
                <input 
                    type="text"
                    name="price" 
                    placeholder="00.00" 
                    onChange={handleChange} 
                    value={product.price}
                    className="text-gray-900 shadow appearance-none border rounded w-full py-2 px-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {/* Campo: Descripción */}
                <label htmlFor="descripcion" className="block text-gray-800 text-sm font-bold mb-2">Product Descripcion</label>
                <textarea 
                    rows={3}  
                    name="descripcion"
                    placeholder="descripcion" 
                    onChange={handleChange}
                    value={product.descripcion}  
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {/* Campo: Selección de Imagen */}
                <label htmlFor="image" className="block text-gray-800 text-sm font-bold mb-2">Product Image</label>
                <input 
                    type="file"
                    className="text-black shadow appearance-none border rounded w-full py-2 px-3 mb-4"
                    onChange={(e) => {
                        setFile(e.target.files[0]); // Captura el archivo binario
                    }}
                />
                
                {/* Previsualización: Muestra la imagen antes de subirla */}
                {file && (
                    <img 
                        className="w-96 object-contain mx-auto my-4" 
                        src={URL.createObjectURL(file)} 
                        alt="Preview" 
                    />
                )} 

                {/* Botón Dinámico: Cambia su texto según el modo (Crear/Editar) */}
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full">
                    {params.id ? "Actualizar Producto" : "Crear Producto"}
                </button>
            </form>
        </div>
    )
}

export default ProductForm;
