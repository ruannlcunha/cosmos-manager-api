import * as usuarioRepository from '../../repository/usuario.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarUsuarioService(usuarioId, data) {
    const usuario = await usuarioRepository.findById(usuarioId);

    if(!usuario) {
        throw new AppError('Usuário não encontrado.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await usuarioRepository.updateUsuarioById(keys, values, usuarioId);
    
    return result;
}