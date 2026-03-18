import * as campanhaRepository from '../../repository/campanha.repository.js';
import * as receitaRepository from '../../repository/receita.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function removerReceitaService(campanhaId, receitaId) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    const receita = await receitaRepository.findReceitaById(receitaId);

    if (!campanha) throw new AppError('Campanha não encontrada.', 404);
    if (!receita) throw new AppError('Receita não encontrada.', 404);

    const diarioCampanha = await campanhaRepository.findCampanhaReceitaByCampanhaAndReceita(campanha.id, receita.id);
    if (!diarioCampanha) throw new AppError('Receita não pertence a esta campanha.', 404);

    await campanhaRepository.deleteCampanhaReceita(campanha.id, receita.id);

    return receita;
}