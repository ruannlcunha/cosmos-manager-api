import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarPersonagemEquipamentoService(equipamentoId, data) {
    const equipamento = await personagemRepository.findEquipamentoById(equipamentoId);

    if(!equipamento) {
        throw new AppError('Equipamento não encontrado.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await personagemRepository.updateEquipamentoById(keys, values, equipamentoId);
    
    return result;
}