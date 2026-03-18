import * as campanhaRepository from '../../../repository/campanha.repository.js';
import { _buscarImagem } from '../../imagem/_base/buscar-imagem.service.js';
import { listarCenasService } from '../listar-cenas.service.js';
import { _buscarReceitasService } from './buscar-receitas.service.js';
import { _buscarRegistrosDiarioService } from './buscar-registros-diario.service.js';

export async function _buscarCampanhaDetalhes(campanha) {
    const jogadores = await campanhaRepository.findUsuariosByCampanhaId(campanha.id);
    const personagens = await campanhaRepository.findPersonagemIdByCampanhaId(campanha.id);
    const capa = await _buscarImagem(campanha.capa_id);
    const receitas = await _buscarReceitasService(campanha);
    const diario = await _buscarRegistrosDiarioService(campanha);
    const cenas = await listarCenasService(campanha.id);
    return {
        jogadores,
        personagens,
        capa,
        receitas,
        diario,
        cenas,
    }
}