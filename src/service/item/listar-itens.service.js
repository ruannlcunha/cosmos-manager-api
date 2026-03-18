
import * as itemRepository from '../../repository/item.repository.js';
import { _buscarImagem } from '../imagem/_base/buscar-imagem.service.js';

export async function listarItensService(filtro) {
    let itens = []
    if (filtro) {
        itens = await itemRepository.findAllItensByNome(filtro);
    }
    else {
        itens = await itemRepository.findAllItens();
    }

    let novosItens = []
    for (const item of itens) {
        const imagem = await _buscarImagem(item.imagem_id)
        const novoItem = { ...item, imagem }
        novosItens = [...novosItens, novoItem]
    }

    return novosItens.sort(function (a, b) {return a.id - b.id; });
}