import { AppError } from '../../config/errors/AppError.js';
import * as campanhaRepository from '../../repository/campanha.repository.js';

export async function criarCenaService(campanhaId, data) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    if (!campanha) throw new AppError('Campanha não encontrada.', 404);

    const result = await campanhaRepository.insertCena(campanhaId, data)
    return result;
}