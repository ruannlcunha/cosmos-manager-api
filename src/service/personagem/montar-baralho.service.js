import * as personagemRepository from '../../repository/personagem.repository.js';

export async function montarBaralhoService(personagemId, data) {
    const baralhoAtual = await personagemRepository.findBaralhoByPersonagemId(personagemId);

    if(!baralhoAtual) {
        await personagemRepository.insertBaralho(data, personagemId);
    }
    else {
        await personagemRepository.updateBaralhoByPersonagemId(data, personagemId);
        await personagemRepository.deleteCartasByPersonagemId(personagemId);
    }

    const novasCartas = []
    for(const carta of data.cartas) {
        const id = await personagemRepository.insertCarta(carta, personagemId)
        const novaCarta = {...carta, id}
        novasCartas.push(novaCarta)
    }
    const novoBaralho = {...data, cartas: novasCartas}

    return novoBaralho
}