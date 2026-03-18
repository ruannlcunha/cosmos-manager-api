import * as usuarioRepository from '../../repository/usuario.repository.js';

export async function criarUsuarioService(data) {
    const usuarioId = await usuarioRepository.insertUsuario(data.apelido, data.nome_de_usuario, data.senha, data.role)

    return usuarioId;
}