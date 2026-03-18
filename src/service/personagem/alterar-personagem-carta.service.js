import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarPersonagemCartaService(cartaId, data) {
    const carta = await personagemRepository.findCartaById(cartaId);

    if(!carta) {
        throw new AppError('Carta não encontrada.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await personagemRepository.updateCartaById(keys, values, cartaId);
    
    return result;
}