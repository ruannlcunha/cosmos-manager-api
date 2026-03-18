import * as campanhaRepository from '../../repository/campanha.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function removerCenaService(campanhaId, cenaId) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    if (!campanha) throw new AppError('Campanha não encontrada.', 404);

    let cena = await campanhaRepository.findCenaByCampanhaIdAndCenaId(campanhaId, cenaId);
    if (!cena) throw new AppError('Cena não encontrada.', 404);

    const result = await campanhaRepository.deleteCenaByCampanhaIdAndCenaId(campanhaId, cenaId);
    
    return result;
}