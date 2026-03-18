import * as campanhaRepository from '../../repository/campanha.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { CENA_OBJETOS_TIPO } from '../../constants/index.js';
import { removerImagemService } from '../imagem/remover-imagem.service.js';

export async function removerCenaObjetoService(campanhaId, cenaId, objetoId) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    if (!campanha) throw new AppError('Campanha não encontrada.', 404);

    let cena = await campanhaRepository.findCenaByCampanhaIdAndCenaId(campanhaId, cenaId);
    if (!cena) throw new AppError('Cena não encontrada.', 404);

    let cenaObjeto = await campanhaRepository.findCenaObjetoByCenaIdAndObjetoId(cenaId, objetoId);
    if (!cenaObjeto) throw new AppError('Objeto de Cena não encontrado.', 404);

    if(cenaObjeto.tipo === CENA_OBJETOS_TIPO.IMAGEM) {
        await removerImagemService(cenaObjeto.valor)
    }

    const result = await campanhaRepository.deleteCenaObjetoByCenaIdAndObjetoId(cenaId, objetoId);
    
    return result;
}