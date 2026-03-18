import * as campanhaRepository from '../../repository/campanha.repository.js';

export async function criarCampanhaService(data) {
    const capaId = data.capa_id ? data.capa_id : null
    const campanhaId = await campanhaRepository.insertCampanha(data.nome, data.descricao, capaId)

    return campanhaId;
}