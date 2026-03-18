import * as campanhaRepository from '../../repository/campanha.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarCenaObjetoService(campanhaId, cenaId, objetoId, data) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    if (!campanha) throw new AppError('Campanha não encontrada.', 404);

    let cena = await campanhaRepository.findCenaByCampanhaIdAndCenaId(campanhaId, cenaId);
    if (!cena) throw new AppError('Cena não encontrada.', 404);

    let cenaObjeto = await campanhaRepository.findCenaObjetoByCenaIdAndObjetoId(cenaId, objetoId);
    if (!cenaObjeto) throw new AppError('Objeto de Cena não encontrado.', 404);

    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await campanhaRepository.updateCenaObjetoByCenaIdAndObjetoId(keys, values, cenaId, objetoId);
    
    return result;
}