import fs from "fs";
import path from "path";
import * as imagemRepository from '../../repository/imagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function removerImagemService(imagemId) {
    const imagem = await imagemRepository.findImagemById(imagemId);

    if (!imagem) {
        throw new AppError('Imagem não encontrada.', 404);
    }
    const filePath = path.join(process.cwd(), "saved_data", imagem.src);

    if (!filePath.startsWith(path.join(process.cwd(), "saved_data") || !fs.existsSync(filePath))) {
        throw new AppError('Imagem não encontrada no diretório.', 404);
    }

    fs.unlinkSync(filePath);

    const result = await imagemRepository.deleteImagem(imagemId);

    return result;
}