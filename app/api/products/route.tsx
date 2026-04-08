import { NextResponse } from "next/server";
import { conn } from "@/app/libs/db";
import { unlink } from "fs/promises";
import cloudinary from "@/app/libs/cloudinary";
import processImage from "@/app/libs/processImage";

////////////////////////////////////////////////////////////////
//O B T I E N E    T O D O S     L O S      R E G I S T R O S
////////////////////////////////////////////////////////////////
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

/////////////////////////////////////////////////
// N U E V O    R E G I S T R O
/////////////////////////////////////////////////
export async function POST(request) {
  try {
    const data = await request.formData();
    const image = data.get("image");

    // 1. Extraemos los valores a variables constantes
    const name = data.get('name');
    const descripcion = data.get('descripcion');
    const price = data.get('price');

     if (!name || name.trim().length === 0) {
      return NextResponse.json(
        { message: "El nombre del producto es obligatorio." },
        { status: 400 }
      );
    }
    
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

    const filePath = await processImage(image) 

    // guarda la imagen a cloudinary - hace Upload 
     const uploadResult = await cloudinary.uploader.upload(filePath) 
       .catch((error) => {
           console.log(error);
       });
  
    console.log(uploadResult);

    if (uploadResult) {
      await unlink(filePath)
    }

    // 2. Insertamos usando las variables
    const result = await conn.query("INSERT INTO PRODUCT SET ?", {
      name: name,
      descripcion: descripcion,
      price: price,
      image: uploadResult.secure_url, 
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
