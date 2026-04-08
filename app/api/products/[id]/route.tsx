import { NextResponse } from "next/server";
import { conn } from "@/app/libs/db";
import { unlink } from "fs/promises";
import cloudinary from "@/app/libs/cloudinary";
import processImage from "@/app/libs/processImage";

//////////////////////////////////////////////////
//Obtiene UN registro
 //////////////////////////////////////////////////
export async function GET(request, context) {

  try {
        const { id } = await context.params; 

        // Consulta usando serverless-mysql
        const result = await conn.query("SELECT * FROM PRODUCT WHERE id = ?", [id]);

        if (result.length == 0) {
          return NextResponse.json({mensaje: 'Producto no encontrado',}, {status: 404,})
        }

        // Cierra la conexión
        await conn.end();
        // Devuelve el resultado
        return NextResponse.json(result[0]);
          
  } catch (error) {
  
    return NextResponse.json({message_error: error.message,}, {status: 500,} )
  }
}

//////////////////////////////////////////////////
//ELIMINA UN REGISTRO
//////////////////////////////////////////////////
export async function DELETE(request, context) {

  try {
    const { id } = await context.params;
    const result = await conn.query("DELETE FROM product WHERE id = ?", id);
 
     if (result.affectedRows === 0)
      {
        return NextResponse.json( 
          {message: "Producto no encontrado",},
          {status: 404,} 
        ); 
      }
    
      return new Response(null,{status: 204} ) 
         
  } catch (error) {
       return NextResponse.json({message: error.message,}, {status: 500,} )
  }
}

//////////////////////////////////////////////////
//A C T U A L I Z A   U N   R E G I S T R O
//////////////////////////////////////////////////
export async function PUT(request, { params }) {
  try {
   
    const data   = await request.formData(); 
    const { id } = await params;
    
    // EXTRAEMOS solo lo que queremos actualizar
    const name        = data.get('name');
    const descripcion = data.get('descripcion');
    const price       = data.get('price');

   if (!name || name.trim().length === 0) {
      return NextResponse.json(
        { message: "El nombre del producto es requerido." },
        { status: 400 }
      );
    }

    if(!descripcion || descripcion.trim().length === 0 ) {
      return NextResponse.json(
        {message: "la descripcion del producto es requerido"},
        {status: 400 }
      );
    } 

    const image =  data.get("image"); 
    const updateData = {
       name: name,
       descripcion: descripcion,
       price: parseFloat(price) // Nos aseguramos de que sea un número
    };

    if (data.get("image")) { 

      const filePath = await processImage(image) 
      //guarda la imagen a cloudinary - hace Upload 
      const uploadResult = await cloudinary.uploader.upload(filePath) 
      console.log(uploadResult); 
      updateData.image = uploadResult.secure_url;

      if (uploadResult) { await unlink(filePath) }
    }

    const result = await conn.query("UPDATE product SET ? WHERE id = ?", [updateData,id]);

    if (result.affectedRows === 0) {
      return NextResponse.json({ message: "Producto no encontrado" }, { status: 404 });
    }

    return NextResponse.json({ message: "Producto actualizado", id });

  } catch (error) {
    console.error("ERROR EN EL PUT:", error.message);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

}

