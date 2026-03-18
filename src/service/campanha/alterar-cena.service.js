import * as campanhaRepository from '../../repository/campanha.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarCenaService(campanhaId, cenaId, data) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    if (!campanha) throw new AppError('Campanha não encontrada.', 404);

    let cena = await campanhaRepository.findCenaByCampanhaIdAndCenaId(campanhaId, cenaId);
    if (!cena) throw new AppError('Cena não encontrada.', 404);

    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await campanhaRepository.updateCenaByCenaId(keys, values, cenaId);
    
    return result;
}