import * as personagemRepository from '../../../repository/personagem.repository.js';
import { _buscarImagem } from '../../imagem/_base/buscar-imagem.service.js';

export async function _buscarVisuaisService(personagem) {
    const visuais = await personagemRepository.findAllVisuaisByPersonagemId(personagem.id)

    let novosVisuais = []
    for (const visual of visuais) {
        const sprite = await _buscarImagem(visual.sprite_id)
        const perfil = await _buscarImagem(visual.perfil_id)
        const novoVisual = { ...visual, sprite, perfil }
        novosVisuais = [...novosVisuais, novoVisual]
    }
    return novosVisuais
}