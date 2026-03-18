
import { AppError } from '../../config/errors/AppError.js';
import * as campanhaRepository from '../../repository/campanha.repository.js';
import { _buscarImagem } from '../imagem/_base/buscar-imagem.service.js';

export async function listarCenaObjetosService(campanhaId, cenaId) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    if (!campanha) throw new AppError('Campanha não encontrada.', 404);
    
        let cena = await campanhaRepository.findCenaByCampanhaIdAndCenaId(campanhaId, cenaId);
        if (!cena) throw new AppError('Cena não encontrada.', 404);

    const cenas = await campanhaRepository.findAllCenaObjetosByCenaId(cenaId);

    return cenas.sort(function (a, b) { return a.id - b.id; });
}