import { pool } from "../config/database/postgres.js"
import { escreverCoringasUpdate } from "../utils/escrever-coringas.util.js";

export async function findPersonagemById(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem WHERE ativo = true AND id = $1", [personagemId]);
    return rows[0];
}

export async function findPontosById(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_pontos WHERE personagem_id = $1", [personagemId]);
    return rows[0];
}

export async function findAtributosById(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_atributos WHERE personagem_id = $1", [personagemId]);
    return rows[0];
}

export async function findCondicoesById(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_condicoes WHERE personagem_id = $1", [personagemId]);
    return rows[0];
}

export async function findClasseById(classeId) {
    const { rows } = await pool.query("SELECT * FROM personagem_classe WHERE ativo = true AND id = $1", [classeId]);
    return rows[0];
}

export async function findFeiticoById(feiticoId) {
    const { rows } = await pool.query("SELECT * FROM personagem_feitico WHERE ativo = true AND id = $1", [feiticoId]);
    return rows[0];
}

export async function findEquipamentoById(equipamentoId) {
    const { rows } = await pool.query("SELECT * FROM personagem_equipamento WHERE ativo = true AND id = $1", [equipamentoId]);
    return rows[0];
}

export async function findItemById(itemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_item WHERE ativo = true AND id = $1", [itemId]);
    return rows[0];
}

export async function findLacoById(lacoId) {
    const { rows } = await pool.query("SELECT * FROM personagem_laco WHERE ativo = true AND id = $1", [lacoId]);
    return rows[0];
}

export async function findVisualById(visualId) {
    const { rows } = await pool.query("SELECT * FROM personagem_visual WHERE id = $1", [visualId]);
    return rows[0];
}

export async function findVisualEmUsoByPersonagemId(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_visual WHERE em_uso = true AND personagem_id = $1", [personagemId]);
    return rows[0];
}

export async function findBaralhoByPersonagemId(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_baralho WHERE personagem_id = $1", [personagemId]);
    return rows[0];
}

export async function findCartaById(cartaId) {
    const { rows } = await pool.query("SELECT * FROM personagem_carta WHERE id = $1", [cartaId]);
    return rows[0];
}

export async function findAllCartasByPersonagemId(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_carta WHERE personagem_id = $1", [personagemId]);
    return rows;
}

export async function findAllPersonagens() {
    const { rows } = await pool.query("SELECT * FROM personagem WHERE ativo = true");
    return rows;
}

export async function findAllPersonagensByUsuarioId(usuarioId) {
    const { rows } = await pool.query("SELECT p.* FROM personagem p INNER JOIN usuario_personagem up ON p.id = up.personagem_id WHERE up.usuario_id = $1", [usuarioId]);
    return rows;
}

export async function findAllVisuaisByPersonagemId(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_visual WHERE personagem_id = $1", [personagemId]);
    return rows;
}

export async function findAllVisuaisByPersonagemIdAndCodigoSecreto(personagemId, codigoSecreto) {
    const { rows } = await pool.query("SELECT * FROM personagem_visual WHERE personagem_id = $1 AND codigo_secreto = $2", [personagemId, codigoSecreto]);
    return rows;
}

export async function findAllClasseById(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_classe WHERE ativo = true AND personagem_id = $1", [personagemId]);
    return rows;
}

export async function findAllFeiticoById(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_feitico WHERE ativo = true AND personagem_id = $1", [personagemId]);
    return rows;
}

export async function findAllEquipamentosById(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_equipamento WHERE personagem_id = $1", [personagemId]);
    return rows;
}

export async function findAllItemById(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_item WHERE ativo = true AND personagem_id = $1", [personagemId]);
    return rows;
}

export async function findAllLacoById(personagemId) {
    const { rows } = await pool.query("SELECT * FROM personagem_laco WHERE ativo = true AND personagem_id = $1", [personagemId]);
    return rows;
}

export async function insertPersonagem(nome, cor_tema, simbolo_id) {
    const { rows } = await pool.query(
        "INSERT INTO personagem (nome, cor_tema, simbolo_id) VALUES ($1, $2, $3) RETURNING id",
        [nome, cor_tema, simbolo_id]);
    return rows[0].id;
}

export async function insertPersonagemPontos(personagemId) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_pontos (personagem_id) VALUES ($1) RETURNING id",
        [personagemId]);
    return rows[0].id;
}

export async function insertPersonagemAtributos(personagemId) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_atributos (personagem_id) VALUES ($1) RETURNING id",
        [personagemId]);
    return rows[0].id;
}

export async function insertPersonagemCondicoes(personagemId) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_condicoes (personagem_id) VALUES ($1) RETURNING id",
        [personagemId]);
    return rows[0].id;
}

export async function insertPersonagemEquipamento(personagemId, tipo) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_equipamento (personagem_id, tipo) VALUES ($1, $2) RETURNING id",
        [personagemId, tipo]);
    return rows[0].id;
}

export async function insertClasse(data) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_classe (personagem_id, nome, nivel, beneficios, poderes) VALUES ($1, $2, $3, $4, $5) RETURNING id",
        [data.personagemId, data.nome, data.nivel, data.beneficios, data.poderes]);
    return rows[0].id;
}

export async function insertFeitico(data) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_feitico (personagem_id, imagem_id, nome, descricao, custo, alvos, duracao, ofensivo) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id",
        [data.personagemId, data.imagem_id, data.nome, data.descricao, data.custo, data.alvos, data.duracao, data.ofensivo]);
    return rows[0].id;
}

export async function insertItem(data) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_item (personagem_id, imagem_id, nome, descricao, custo) VALUES ($1, $2, $3, $4, $5) RETURNING id",
        [data.personagemId, data.imagem_id, data.nome, data.descricao, data.custo]);
    return rows[0].id;
}

export async function insertLaco(data) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_laco (personagem_id, imagem_id, nome, admiracao, inferioridade, lealdade, desconfianca, afeto, odio) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id",
        [data.personagemId, data.imagem_id, data.nome, data.admiracao, data.inferioridade, data.lealdade, data.desconfianca, data.afeto, data.odio]);
    return rows[0].id;
}

export async function insertBaralho(data, personagemId) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_baralho (personagem_id, conjunto1, conjunto2, conjunto3, conjunto4) VALUES ($1, $2, $3, $4, $5) RETURNING id",
        [personagemId, data.conjunto1, data.conjunto2, data.conjunto3, data.conjunto4]);
    return rows[0].id;
}

export async function insertCarta(data, personagemId) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_carta (personagem_id, nome, naipe, valor, mesa, posicao_arr) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id",
        [personagemId, data.nome, data.naipe, data.valor, data.mesa, data.posicao_arr]);
    return rows[0].id;
}

export async function insertVisual( personagemId, nome, descricao, codigo, sprite_id, perfil_id ) {
    const { rows } = await pool.query(
        "INSERT INTO personagem_visual ( personagem_id, nome, descricao, codigo_secreto, sprite_id, perfil_id ) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id",
        [ personagemId, nome, descricao, codigo, sprite_id, perfil_id ]);
    return rows[0].id;
}

export async function updatePersonagemById(keys, values, personagemId) {
    const { rows } = await pool.query(
        `UPDATE personagem SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length + 1} RETURNING id`,
        [...values, personagemId]
    );
    return rows[0].id;
}

export async function updatePontosByPersonagemId(keys, values, personagemId) {
    const { rows } = await pool.query(
        `UPDATE personagem_pontos SET ${escreverCoringasUpdate(keys)} WHERE personagem_id = $${keys.length + 1} RETURNING id`,
        [...values, personagemId]
    );
    return rows[0].id;
}

export async function updateAtributosByPersonagemId(keys, values, personagemId) {
    const { rows } = await pool.query(
        `UPDATE personagem_atributos SET ${escreverCoringasUpdate(keys)} WHERE personagem_id = $${keys.length + 1} RETURNING id`,
        [...values, personagemId]
    );
    return rows[0].id;
}

export async function updateCondicoesByPersonagemId(keys, values, personagemId) {
    const { rows } = await pool.query(
        `UPDATE personagem_condicoes SET ${escreverCoringasUpdate(keys)} WHERE personagem_id = $${keys.length + 1} RETURNING id`,
        [...values, personagemId]
    );
    return rows[0].id;
}

export async function updateClasseById(keys, values, classeId) {
    const { rows } = await pool.query(
        `UPDATE personagem_classe SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length + 1} RETURNING id`,
        [...values, classeId]
    );
    return rows[0].id;
}

export async function updateFeiticoById(keys, values, feiticoId) {
    const { rows } = await pool.query(
        `UPDATE personagem_feitico SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length + 1} RETURNING id`,
        [...values, feiticoId]
    );
    return rows[0].id;
}

export async function updateEquipamentoById(keys, values, equipamentoId) {
    const { rows } = await pool.query(
        `UPDATE personagem_equipamento SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length + 1} RETURNING id`,
        [...values, equipamentoId]
    );
    return rows[0].id;
}

export async function updateItemById(keys, values, itemId) {
    const { rows } = await pool.query(
        `UPDATE personagem_item SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length + 1} RETURNING id`,
        [...values, itemId]
    );
    return rows[0].id;
}

export async function updateLacoById(keys, values, lacoId) {
    const { rows } = await pool.query(
        `UPDATE personagem_laco SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length + 1} RETURNING id`,
        [...values, lacoId]
    );
    return rows[0].id;
}

export async function updateVisualVisibilidadeById(visibilidade, visualId) {
    const { rows } = await pool.query(
        `UPDATE personagem_visual SET visivel = $1 WHERE id = $2 RETURNING id`,
        [visibilidade, visualId]
    );
    return rows[0].id;
}

export async function updateVisualEmUsoById(em_uso, visualId) {
    const { rows } = await pool.query(
        `UPDATE personagem_visual SET em_uso = $1 WHERE id = $2 RETURNING id`,
        [em_uso, visualId]
    );
    return rows[0].id;
}

export async function updateCartaById(keys, values, cartaId) {
    const { rows } = await pool.query(
        `UPDATE personagem_carta SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length + 1} RETURNING id`,
        [...values, cartaId]
    );
    return rows[0].id;
}

export async function updateBaralhoByPersonagemId(data, personagemId) {
    const { rows } = await pool.query(
        "UPDATE personagem_baralho SET conjunto1 = $1, conjunto2 = $2, conjunto3 = $3, conjunto4 = $4 WHERE personagem_id = $5 RETURNING id",
        [data.conjunto1, data.conjunto2, data.conjunto3, data.conjunto4, personagemId]);
    return rows[0].id;
}

export async function deletePersonagemById(personagemId) {
    const { rows } = await pool.query(
        `UPDATE personagem SET ativo = false WHERE id = $1`,
        [personagemId]
    );
    return rows[0];
}

export async function deletePersonagemPontosByPersonagemId(personagemId) {
    const { rows } = await pool.query(
        `UPDATE personagem_pontos SET ativo = false WHERE id = $1`,
        [personagemId]
    );
    return rows[0];
}

export async function deletePersonagemAtributosByPersonagemId(personagemId) {
    const { rows } = await pool.query(
        `UPDATE personagem_atributos SET ativo = false WHERE id = $1`,
        [personagemId]
    );
    return rows[0];
}

export async function deletePersonagemCondicoesByPersonagemId(personagemId) {
    const { rows } = await pool.query(
        `UPDATE personagem_condicoes SET ativo = false WHERE id = $1`,
        [personagemId]
    );
    return rows[0];
}

export async function deleteLacoById(lacoId) {
    const { rows } = await pool.query(
        `UPDATE personagem_laco SET ativo = false WHERE id = $1 RETURNING id`,
        [lacoId]
    );
    return rows[0].id;
}

export async function deleteClasseById(classeId) {
    const { rows } = await pool.query(
        `UPDATE personagem_classe SET ativo = false WHERE id = $1 RETURNING id`,
        [classeId]
    );
    return rows[0].id;
}

export async function deleteFeiticoById(feiticoId) {
    const { rows } = await pool.query(
        `UPDATE personagem_feitico SET ativo = false WHERE id = $1 RETURNING id`,
        [feiticoId]
    );
    return rows[0].id;
}

export async function deleteItemById(itemId) {
    const { rows } = await pool.query(
        `UPDATE personagem_item SET ativo = false WHERE id = $1 RETURNING id`,
        [itemId]
    );
    return rows[0].id;
}

export async function deleteCartasByPersonagemId(personagemId) {
    const { rows } = await pool.query(
        `DELETE FROM personagem_carta WHERE personagem_id = $1 RETURNING id`,
        [personagemId]
    );
    return rows[0];
}
