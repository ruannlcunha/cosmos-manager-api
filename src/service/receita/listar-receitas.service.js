
import * as receitaRepository from '../../repository/receita.repository.js';
import { _buscarImagem } from '../imagem/_base/buscar-imagem.service.js';

export async function listarReceitasService() {
    let receitas = []
    receitas = await receitaRepository.findAllReceitas();

    let novasReceitas = []
    for (const receita of receitas) {
        const receitaImagem = await _buscarImagem(receita.imagem_id)
        const novaReceita = { ...receita, imagem: receitaImagem }
        novasReceitas = [...novasReceitas, novaReceita]
    }
    return novasReceitas;
}