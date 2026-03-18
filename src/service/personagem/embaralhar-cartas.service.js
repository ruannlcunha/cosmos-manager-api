import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function embaralharCartasService(data) {
    let novasCartas = []
    for (const carta of data.cartas) {
        const cartaAntiga = await personagemRepository.findCartaById(carta.id);
        if (!cartaAntiga) {
            throw new AppError(`Carta de id ${carta.id} não encontrada.`, 404);
        }
        novasCartas.push(cartaAntiga)
    }

    for (const carta of data.cartas) {
        const keys = ["mesa", "posicao_arr"];
        const values = [carta.mesa, carta.posicao_arr];
        await personagemRepository.updateCartaById(keys, values, carta.id);
        novasCartas = novasCartas.map(_carta => {
            if (_carta.id === carta.id) {
                return { ..._carta, ...carta }
            }
            return carta
        })
    }

    return novasCartas;
}