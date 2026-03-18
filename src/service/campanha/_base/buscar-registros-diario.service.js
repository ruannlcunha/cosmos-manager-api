import * as campanhaRepository from '../../../repository/campanha.repository.js';
import { _buscarImagem } from '../../imagem/_base/buscar-imagem.service.js';

export async function _buscarRegistrosDiarioService(campanha) {
    const registrosDiario = await campanhaRepository.findAllDiarioByCampanhaId(campanha.id)

    let novosRegistrosDiario = []
    for (const registroDiario of registrosDiario) {
        const registroDiarioImagem = await _buscarImagem(registroDiario.imagem_id)
        const novoRegistroDiario = { ...registroDiario, imagem: registroDiarioImagem }
        novosRegistrosDiario = [...novosRegistrosDiario, novoRegistroDiario]
    }
    return novosRegistrosDiario
}