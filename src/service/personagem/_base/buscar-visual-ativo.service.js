import * as personagemRepository from '../../../repository/personagem.repository.js';
import { _buscarImagem } from '../../imagem/_base/buscar-imagem.service.js';

export async function _buscarVisualAtivoService(personagem) {
    const visual = await personagemRepository.findVisualEmUsoByPersonagemId(personagem.id);
    
    if(!visual) return null

    const sprite = await _buscarImagem(visual.sprite_id)
    const perfil = await _buscarImagem(visual.perfil_id)
    const novoVisual = { ...visual, sprite, perfil }
    return novoVisual
}