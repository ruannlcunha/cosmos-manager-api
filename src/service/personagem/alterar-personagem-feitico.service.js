import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarPersonagemFeiticoService(feiticoId, data) {
    const feitico = await personagemRepository.findFeiticoById(feiticoId);

    if(!feitico) {
        throw new AppError('Feitiço não encontrado.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await personagemRepository.updateFeiticoById(keys, values, feiticoId);
    
    return result;
}