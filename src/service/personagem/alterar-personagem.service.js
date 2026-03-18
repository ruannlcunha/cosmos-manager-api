import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarPersonagemService(id, data) {
    const personagem = await personagemRepository.findPersonagemById(id);

    if(!personagem) {
        throw new AppError('Personagem não encontrado.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await personagemRepository.updatePersonagemById(keys, values, id);
    
    return result;
}