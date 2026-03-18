import * as campanhaRepository from '../../repository/campanha.repository.js';
import * as receitaRepository from '../../repository/receita.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function adicionarReceitaService(campanhaId, receitaId) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    const receita = await receitaRepository.findReceitaById(receitaId);

    if (!campanha) throw new AppError('Campanha não encontrada.', 404);
    if (!receita) throw new AppError('Receita não encontrada.', 404);

    const diarioCampanha = await campanhaRepository.findCampanhaReceitaByCampanhaAndReceita(campanha.id, receita.id);
    if (diarioCampanha) throw new AppError('Receita já pertence a esta campanha.', 400);

    await campanhaRepository.insertCampanhaReceita(campanha.id, receita.id);

    return receita;
}