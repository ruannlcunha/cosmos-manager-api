import * as receitaRepository from '../../repository/receita.repository.js';

export async function criarReceitaService(data) {

    const receitaId = await receitaRepository.insertReceita( data.nome, data.custo, data.efeito, data.imagem_id )

    return receitaId;
}