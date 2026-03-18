import * as personagemRepository from '../../../repository/personagem.repository.js';
import { _buscarImagem } from '../../imagem/_base/buscar-imagem.service.js';

export async function _buscarItensService(personagem) {
    const itens = await personagemRepository.findAllItemById(personagem.id)

    let novosItens = []
    for (const item of itens) {
        const itemImagem = await _buscarImagem(item.imagem_id)
        const novoItem = { ...item, imagem: itemImagem }
        novosItens = [...novosItens, novoItem]
    }
    return novosItens
}