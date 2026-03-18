import * as personagemRepository from '../../../repository/personagem.repository.js';
import { _buscarImagem } from '../../imagem/_base/buscar-imagem.service.js';
import { _buscarEquipamentosService } from './buscar-equipamentos.service.js';
import { _buscarFeiticosService } from './buscar-feiticos.service.js';
import { _buscarItensService } from './buscar-itens.service.js';
import { _buscarLacosService } from './buscar-lacos.service.js';
import { _buscarVisuaisService } from './buscar-visuais.service.js';
import { _buscarVisualAtivoService } from './buscar-visual-ativo.service.js';

export async function _buscarPersonagemDetalhes(personagem) {
    const pontos = await personagemRepository.findPontosById(personagem.id);
    const atributos = await personagemRepository.findAtributosById(personagem.id);
    const condicoes = await personagemRepository.findCondicoesById(personagem.id);
    const classes = await personagemRepository.findAllClasseById(personagem.id);
    const feiticos = await _buscarFeiticosService(personagem);
    const equipamentos = await _buscarEquipamentosService(personagem);
    const itens = await _buscarItensService(personagem);
    const lacos = await _buscarLacosService(personagem);
    const visuais = await _buscarVisuaisService(personagem);
    const visualAtivo = await _buscarVisualAtivoService(personagem);
    const simbolo = await _buscarImagem(personagem.simbolo_id)
    const baralho = await personagemRepository.findBaralhoByPersonagemId(personagem.id);
    const cartas = await personagemRepository.findAllCartasByPersonagemId(personagem.id);
    return {
        pontos,
        atributos,
        condicoes,
        classes,
        feiticos,
        equipamentos,
        itens,
        lacos,
        visuais,
        visualAtivo,
        simbolo,
        baralho: baralho ? {...baralho, cartas} : null,
    }
}