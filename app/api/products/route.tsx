import { NextResponse } from "next/server";
import { conn } from "@/app/libs/db";
import { writeFile } from "fs/promises";
import path from "path"; 

export async function GET() {

   try {
     
    const result = await conn.query("SELECT * FROM PRODUCT") 
    return NextResponse.json(result)

   } catch (error) {
    console.log(error)
    return NextResponse.json( 
        { message: error.message, },
        { status: 500, }
       );
   }
}

export async function POST(request) {
  try {
    const data = await request.formData();
    const image = data.get("image");

    // 1. Extraemos los valores a variables constantes
    const name = data.get('name');
    const descripcion = data.get('descripcion');
    const price = data.get('price');

    if (!image) {
      return NextResponse.json({ message: "imagen requerida 2" }, { status: 400 });
    }

    // AQUÍ LA LÓGICA DE LA IMAGEN (Opcional)
    if (!image || image == "null") {
       return NextResponse.json(
        { message: "La imagen del producto es obligatoria para el registro." },
        { status: 400 }
      );
    }

    const bytes = await image.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const filePath = path.join( process.cwd(), 'public' , image.name) 
    await writeFile(filePath, buffer) 

    // 2. Insertamos usando las variables
    const result = await conn.query("INSERT INTO PRODUCT SET ?", {
      name: name,
      descripcion: descripcion,
      price: price
    });

    console.log(result);

    // 3. Ahora sí, name, descripcion y price existen aquí
    return NextResponse.json({
      name: name,
      descripcion: descripcion,
      price: price,
      id: result.insertId
    });

  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}