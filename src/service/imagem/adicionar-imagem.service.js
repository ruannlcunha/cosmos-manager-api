import fs from "fs";
import path from "path";
import { AppError } from '../../config/errors/AppError.js';
import * as imagemRepository from '../../repository/imagem.repository.js';
import { generateFileName } from "../../utils/generate-file-name.js";

export async function adicionarImagemService(data) {
    const dataUri = data.dataUri;
    const fileName = generateFileName(data.src);

    const folderPath = path.join(process.cwd(), "saved_data");
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
    }

    const matches = dataUri.match(/^data:(.+);base64,(.+)$/);
    if (!matches) {
        throw new AppError('Data URI inválida', 400);
    }
    const base64Data = matches[2];
    const filePath = path.join(folderPath, fileName);
    const buffer = Buffer.from(base64Data, "base64");
    fs.writeFileSync(filePath, buffer);

    const result = await imagemRepository.insertImagem(fileName, data.src)
    return result;
}