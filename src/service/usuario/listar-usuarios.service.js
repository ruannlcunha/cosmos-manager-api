import * as usuarioRepository from '../../repository/usuario.repository.js';

export async function listarUsuariosService() {
    const usuarios = await usuarioRepository.findAllUsuarios();
    const usuariosResponse = usuarios.map(usuario=> {
        const {id, apelido, role} = usuario
        return {id, apelido, role}
    })
    return usuariosResponse;
}