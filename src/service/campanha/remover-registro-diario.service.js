import * as campanhaRepository from '../../repository/campanha.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { removerImagemService } from '../imagem/remover-imagem.service.js';

export async function removerRegistroDiarioService(diarioId) {
    const registroDiario = await campanhaRepository.findCampanhaDiarioById(diarioId);

    if (!registroDiario || !registroDiario.ativo) {
        throw new AppError('Registro de diário não encontrado.', 404);
    }

    if (registroDiario.imagem_id) {
        await removerImagemService(registroDiario.imagem_id)
    }

    const result = await campanhaRepository.deleteCampanhaDiarioById(diarioId);

    return result;
}