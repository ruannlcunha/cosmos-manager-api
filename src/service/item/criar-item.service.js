
import * as itemRepository from '../../repository/item.repository.js';
import { _buscarImagem } from '../imagem/_base/buscar-imagem.service.js';

export async function criarItemPersonagemService(data) {
    const itemId = await itemRepository.insertItem(data.nome, data.descricao, data.custo, data.imagem_id)
    return itemId;
}