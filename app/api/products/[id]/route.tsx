import { NextResponse } from "next/server";
import { conn } from "@/app/libs/db";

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

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const data = await request.json();
    
    // EXTRAEMOS solo lo que queremos actualizar
    const { name, descripcion, price } = data;
    const updateData = { name, descripcion, price };

    console.log("procesando..." )
    const result = await conn.query("UPDATE product SET ? WHERE id = ?", [updateData, id]);

    if (result.affectedRows === 0) {
      return NextResponse.json({ message: "Producto no encontrado" }, { status: 404 });
    }

   return NextResponse.json({ message: "Producto actualizado", id });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

}
