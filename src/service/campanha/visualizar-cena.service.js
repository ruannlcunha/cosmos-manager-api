
import { AppError } from '../../config/errors/AppError.js';
import * as campanhaRepository from '../../repository/campanha.repository.js';
import { _buscarImagem } from '../imagem/_base/buscar-imagem.service.js';

export async function visualizarCenaService(campanhaId, cenaId) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    if (!campanha) throw new AppError('Campanha não encontrada.', 404);

    let cena = await campanhaRepository.findCenaByCampanhaIdAndCenaId(campanhaId, cenaId);
    if (!cena) throw new AppError('Cena não encontrada.', 404);
    
    if (cena.fundo_id) {
        const fundo = await _buscarImagem(cena.fundo_id)
        cena = { ...cena, fundo }
    }

    return cena
}