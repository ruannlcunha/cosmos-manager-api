import * as usuarioRepository from '../../repository/usuario.repository.js';
import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { _buscarPersonagemDetalhes } from './_base/buscar-personagem-detalhes.service.js';
import { USUARIO_ROLE } from '../../constants/usuario-role.constant.js';

export async function visualizarPersonagemService(personagemId, usuarioId) {
    const personagem = await personagemRepository.findPersonagemById(personagemId);
    if (!personagem) throw new AppError('Personagem não encontrado.', 404);

    if (usuarioId) {
        const usuario = await usuarioRepository.findById(usuarioId);
        if (!usuario) throw new AppError('Usuário não encontrado.', 404);
        
        const permissao = await usuarioRepository.existsByPersonagemAndUsuario(personagem.id, usuario.id);
        if (!permissao && usuario.role !== USUARIO_ROLE.ADM) throw new AppError('Usuário não possui permissão para este personagem.', 401);
    }


    const personagemDetalhes = await _buscarPersonagemDetalhes(personagem)
    const novoPersonagem = { ...personagem, ...personagemDetalhes }
    return novoPersonagem;
}