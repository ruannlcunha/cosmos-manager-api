import * as personagemRepository from '../../../repository/personagem.repository.js';
import { _buscarImagem } from '../../imagem/_base/buscar-imagem.service.js';

export async function _buscarEquipamentosService(personagem) {
    const equipamentos = await personagemRepository.findAllEquipamentosById(personagem.id)

    let novosEquipamentos = []
    for (const equipamento of equipamentos) {
        const equipamentoImagem = await _buscarImagem(equipamento.imagem_id)
        const novoEquipamento = { ...equipamento, imagem: equipamentoImagem }
        novosEquipamentos = [...novosEquipamentos, novoEquipamento]
    }
    return novosEquipamentos
}