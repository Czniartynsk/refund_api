import fs from "node:fs"
import path from "node:path"

import uploadConfig from "@/configs/upload"

class DiskStorage {
    // Método pra salvar o arquivo
    async saveFile(file: string){
        // Pega a pasta temporária (Onde o arquivo tá, O arquiv de fato)
        const tmpPath = path.resolve(uploadConfig.TMP_FOLDER, file)
        // Pega o destino do arquivo
        const destPath = path.resolve(uploadConfig.UPLOADS_FOLDER, file)

        // Verifica se o arquivo realmente existe
        try {
            // Tenta acessa o arquivo na pasta temporária
            await fs.promises.access(tmpPath)            
        } catch (error) {
            console.log(error)
            throw new Error(`Arquivo não encontrado: ${tmpPath}`)
        }

        // Garante que a pasta exista dentro da pasta temporária
        await fs.promises.mkdir(uploadConfig.UPLOADS_FOLDER, { recursive: true })
        // Muda o arquivo de lugar
        await fs.promises.rename(tmpPath, destPath)

        return file
    }

    // Possibilidade de deletar da pasta temporária ou da pasta de upload
    async deleteFile(file: string, type: "tmp" | "upload"){
        const pathFile = type === "tmp" ? uploadConfig.TMP_FOLDER : uploadConfig.UPLOADS_FOLDER

        const filePath = path.resolve(pathFile, file)

        // Verifica se o arquivo está disponível ou não
        try {
            await fs.promises.stat(filePath)
        } catch {
            return
        }

        // Deleta o arquivo
        await fs.promises.unlink(filePath)
    }
}

export { DiskStorage }