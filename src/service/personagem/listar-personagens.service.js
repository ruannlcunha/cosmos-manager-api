
import * as usuarioRepository from '../../repository/usuario.repository.js';
import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { _buscarPersonagemDetalhes } from './_base/buscar-personagem-detalhes.service.js';
import { USUARIO_ROLE } from '../../constants/usuario-role.constant.js';

export async function listarPersonagensService(usuarioId) {
    let personagens = []
    if (usuarioId) {
        const usuario = await usuarioRepository.findById(usuarioId);
        if (!usuario) throw new AppError('Usuário não encontrado.', 404);

        if (usuario.role === USUARIO_ROLE.ADM) {
            personagens = await personagemRepository.findAllPersonagens();
        }
        else {
            personagens = await personagemRepository.findAllPersonagensByUsuarioId(usuarioId);
        }
    }
    else {
        personagens = await personagemRepository.findAllPersonagens();
    }

    let novosPersonagens = []
    for (const personagem of personagens) {
        const personagemDetalhes = await _buscarPersonagemDetalhes(personagem)
        const novoPersonagem = { ...personagem, ...personagemDetalhes }
        novosPersonagens = [...novosPersonagens, novoPersonagem]
    }

    return novosPersonagens.sort(function (a, b) {return a.id - b.id; });
}