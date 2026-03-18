import { created, ok } from '../config/http/response.js';
import { alterarItemPersonagemService } from '../service/item/alterar-item.service.js';
import { criarItemPersonagemService } from '../service/item/criar-item.service.js';
import { listarItensService } from '../service/item/listar-itens.service.js';
import { removerItemPersonagemService } from '../service/item/remover-item.service.js';


export async function listar(req, res) {
    const { filtro } = req.query;
    const itens = await listarItensService(filtro);
    return ok(res, itens);
}

export async function criar(req, res) {
    const itens = await criarItemPersonagemService(req.body);
    return created(res, itens);
}

export async function alterar(req, res) {
    const { itemId } = req.params;
    const itens = await alterarItemPersonagemService(itemId, req.body);
    return ok(res, itens);
}

export async function remover(req, res) {
    const { itemId } = req.params;
    const itens = await removerItemPersonagemService(itemId);
    return ok(res, itens);
}