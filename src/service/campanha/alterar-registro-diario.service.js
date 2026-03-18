import * as campanhaRepository from '../../repository/campanha.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarRegistroDiarioService(diarioId, data) {
    const registroDiario = await campanhaRepository.findCampanhaDiarioById(diarioId);

    if (!registroDiario || !registroDiario.ativo) {
        throw new AppError('Registro de diário não encontrado.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await campanhaRepository.updateCampanhaDiarioById(keys, values, diarioId);
    
    return result;
}