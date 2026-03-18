import * as campanhaRepository from '../../repository/campanha.repository.js';

export async function criarRegistroDiarioService(campanhaId, data) {
    const result = await campanhaRepository.insertCampanhaDiario(campanhaId, data)
    return result;
}