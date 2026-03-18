
import { AppError } from '../../config/errors/AppError.js';
import * as campanhaRepository from '../../repository/campanha.repository.js';
import { _buscarImagem } from '../imagem/_base/buscar-imagem.service.js';

export async function listarCenasService(campanhaId) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    if (!campanha) throw new AppError('Campanha não encontrada.', 404);

    const cenas = await campanhaRepository.findAllCenasByCampanhaId(campanhaId);

    let novasCenas = []
    for (const cena of cenas) {
        let fundo = null
        if (cena.fundo_id) {
            fundo = await _buscarImagem(cena.fundo_id)
        }
        let novaCena = { ...cena, fundo}
        novasCenas = [...novasCenas, novaCena]
    }

    return novasCenas.sort(function (a, b) { return a.id - b.id; });
}