import * as personagemRepository from '../../../repository/personagem.repository.js';
import { _buscarImagem } from '../../imagem/_base/buscar-imagem.service.js';

export async function _buscarFeiticosService(personagem) {
    const feiticos = await personagemRepository.findAllFeiticoById(personagem.id)

    let novosFeiticos = []
    for (const feitico of feiticos) {
        const feiticoImagem = await _buscarImagem(feitico.imagem_id)
        const novoFeitico = { ...feitico, imagem: feiticoImagem }
        novosFeiticos = [...novosFeiticos, novoFeitico]
    }
    return novosFeiticos
}