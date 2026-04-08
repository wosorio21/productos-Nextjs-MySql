import { writeFile, unlink } from "fs/promises" ; 
import path from "path"; 

async function proccessImage(image) {
        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)

        const filePath = path.join( process.cwd(), 'public' , image.name) 
        await writeFile(filePath, buffer) 
        
        return filePath;
}

export default proccessImage;
