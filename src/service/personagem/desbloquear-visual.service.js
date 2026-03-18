import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function desbloquearVisualService(personagemId, data) {
    const visuais = await personagemRepository.findAllVisuaisByPersonagemIdAndCodigoSecreto(personagemId, data.codigoSecreto);

    if (!visuais.length) {
        throw new AppError('Nenhum visual foi desbloqueado. Verifique o código inserido.', 404);
    }
    const visuaisIds = []
    for (const visual of visuais) {
        await personagemRepository.updateVisualVisibilidadeById(1, visual.id);
        visuaisIds.push(visual.id)
    }

    return visuaisIds;
}