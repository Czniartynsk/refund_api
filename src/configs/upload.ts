import multer from "multer";
import path from "node:path"
import crypto from "node:crypto"

// Endereço da pasta temporária pra manipular o arquivo antes de mandar pra pasta final
const TMP_FOLDER = path.resolve(__dirname, "..", "..", "tmp")

// Pasta final
// const UPLOADS_FOLDER = path.relative(TMP_FOLDER, "uploads")
const UPLOADS_FOLDER = path.resolve(TMP_FOLDER, "uploads");


const MAX_SIZE = 3 // 3MB
// Tamanho máximo aceito de um arquivo
const MAX_FILE_SIZE = 1024 * 1024 * MAX_SIZE
// Formatos de imagem aceitos
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"]

// O multer é um middleware
const MULTER = {
    // Método que permite manipular o arquivo no próprio disco que a api está rodando
    storage: multer.diskStorage({
        // Diz pra qual pasta vai
        destination: TMP_FOLDER,
        filename(request, file, callback){
            // Gera sequencia randomica de bytes de tamanho 10 em hexadecimal
            const fileHash = crypto.randomBytes(10).toString("hex")
            // Para que os arquivos não corram risco de se sobrepor
            const fileName = `${fileHash}-${file.originalname}`

            return callback(null, fileName)
        }
    })
}

// Exporta tudo, a pasta temporária, pasta de upload, 
// próprio multer, tamanho máximo do arquivo e os formatos aceitos

export default {
    TMP_FOLDER,
    UPLOADS_FOLDER,
    MULTER,
    MAX_SIZE,
    MAX_FILE_SIZE,
    ACCEPTED_IMAGE_TYPES,
}