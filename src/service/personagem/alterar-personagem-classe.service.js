import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarPersonagemClasseService(classeId, data) {
    const classe = await personagemRepository.findClasseById(classeId);

    if(!classe) {
        throw new AppError('Classe não encontrada.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await personagemRepository.updateClasseById(keys, values, classeId);
    
    return result;
}