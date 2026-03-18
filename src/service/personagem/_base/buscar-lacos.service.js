import * as personagemRepository from '../../../repository/personagem.repository.js';
import { _buscarImagem } from '../../imagem/_base/buscar-imagem.service.js';

export async function _buscarLacosService(personagem) {
    const lacos = await personagemRepository.findAllLacoById(personagem.id)

    let novosLacos = []
    for (const laco of lacos) {
        const lacoImagem = await _buscarImagem(laco.imagem_id)
        const novoLaco = { ...laco, imagem: lacoImagem }
        novosLacos = [...novosLacos, novoLaco]
    }
    return novosLacos
}