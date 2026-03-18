import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { removerImagemService } from '../imagem/remover-imagem.service.js';

export async function removerPersonagemClasseService(classeId) {
    const classe = await personagemRepository.findClasseById(classeId);

    if(!classe) {
        throw new AppError('Classe não encontrada.', 404);
    }
    
    if(classe.imagem_id) {
        await removerImagemService(classe.imagem_id)
    }

    const result = await personagemRepository.deleteClasseById(classeId);
    
    return result;
}