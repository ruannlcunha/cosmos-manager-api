import { ok } from '../config/http/response.js';
import { criarReceitaService } from '../service/receita/criar-receita.service.js';
import { listarReceitasService } from '../service/receita/listar-receitas.service.js';


export async function listar(req, res) {
    const receitas = await listarReceitasService();
    return ok(res, receitas);
}

export async function criar(req, res) {
    const receitas = await criarReceitaService(req.body);
    return ok(res, receitas);
}