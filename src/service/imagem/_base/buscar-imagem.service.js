import { AppError } from '../../../config/errors/AppError.js';
import * as imagemRepository from '../../../repository/imagem.repository.js';
import { fileToDataURI } from '../../../utils/file-to-data-uri.util.js';

export async function _buscarImagem(imagemId) {
    if(imagemId) {
        const imagem = await imagemRepository.findImagemById(imagemId);
        
        if (!imagem || !imagem.ativo) {
            throw new AppError(`Imagem(${imagemId}) não encontrada.`, 404);
        }
        const dataUri = await fileToDataURI(imagem.src)
        const novaImagem = { ...imagem, dataUri };
        return novaImagem;
    }
    return null
}