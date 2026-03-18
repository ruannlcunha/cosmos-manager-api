import * as receitaRepository from '../../../repository/receita.repository.js';
import { _buscarImagem } from '../../imagem/_base/buscar-imagem.service.js';

export async function _buscarReceitasService(campanha) {
    const receitas = await receitaRepository.findAllReceitaByCampanhaId(campanha.id)

    let novosReceitas = []
    for (const receita of receitas) {
        const receitaImagem = await _buscarImagem(receita.imagem_id)
        const novoReceita = { ...receita, imagem: receitaImagem }
        novosReceitas = [...novosReceitas, novoReceita]
    }
    return novosReceitas
}