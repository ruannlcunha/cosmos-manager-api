import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { _buscarPersonagemDetalhes } from './_base/buscar-personagem-detalhes.service.js';

export async function alterarPersonagemAtributosService(personagemId, data) {
    const personagem = await personagemRepository.findPersonagemById(personagemId);

    if(!personagem) {
        throw new AppError('Personagem não encontrado.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await personagemRepository.updateAtributosByPersonagemId(keys, values, personagemId);
    
    return result;
}