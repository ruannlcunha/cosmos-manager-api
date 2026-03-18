import { created, ok } from '../config/http/response.js';
import { _buscarImagem } from '../service/imagem/_base/buscar-imagem.service.js';
import { adicionarImagemService } from '../service/imagem/adicionar-imagem.service.js';
import { removerImagemService } from '../service/imagem/remover-imagem.service.js';

export async function adicionar(req, res) {
    const result = await adicionarImagemService(req.body);
    return created(res, result);
}

export async function visualizar(req, res) {
    const { imagemId } = req.params
    const result = await _buscarImagem(imagemId);
    return ok(res, result);
}

export async function remover(req, res) {
    const { imagemId } = req.params
    const result = await removerImagemService(imagemId);
    return ok(res, result);
}