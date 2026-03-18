import { AppError } from '../../config/errors/AppError.js';
import * as usuarioRepository from '../../repository/usuario.repository.js';

export async function realizarLoginService(data) {
    const usuario = await usuarioRepository.findUsuarioByNomeUsuarioAndSenha(data.usuario, data.senha)
    if (!usuario) {
        throw new AppError('Usuário inexistente ou senha inválida.', 400);
    }
    return {
        id: usuario.id,
        apelido: usuario.apelido,
        nome_de_usuario: usuario.nome_de_usuario,
        role: usuario.role,
    }
    
};