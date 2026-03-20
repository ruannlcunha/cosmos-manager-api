import { EQUIPAMENTO_TIPO } from '../../constants/index.js';
import * as personagemRepository from '../../repository/personagem.repository.js';

export async function criarPersonagemService(data) {
    const nome = data.nome ? data.nome : "???"
    const cor_tema = data.cor_tema ? data.cor_tema : "cinza"
    const simbolo_id = data.simbolo_id ? data.simbolo_id : null
    const personagemId = await personagemRepository.insertPersonagem(nome, cor_tema, simbolo_id)
    await personagemRepository.insertPersonagemPontos(personagemId)
    await personagemRepository.insertPersonagemAtributos(personagemId)
    await personagemRepository.insertPersonagemCondicoes(personagemId)
    
    await personagemRepository.insertPersonagemEquipamento(personagemId, EQUIPAMENTO_TIPO.ARMADURA)
    await personagemRepository.insertPersonagemEquipamento(personagemId, EQUIPAMENTO_TIPO.MAO_PRIMARIA)
    await personagemRepository.insertPersonagemEquipamento(personagemId, EQUIPAMENTO_TIPO.MAO_SECUNDARIA)
    await personagemRepository.insertPersonagemEquipamento(personagemId, EQUIPAMENTO_TIPO.ACESSORIO)

    return personagemId;
}