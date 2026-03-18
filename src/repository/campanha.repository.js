import { pool } from "../config/database/postgres.js"
import { escreverCoringasUpdate } from "../utils/escrever-coringas.util.js";

export async function findCampanhaById(campanhaId) {
    const {rows} = await pool.query("SELECT * FROM campanha WHERE id = $1 AND ativo = true", [campanhaId]);
    return rows[0];
}

export async function findCampanhaReceitaByCampanhaAndReceita(campanhaId, receitaId) {
    const {rows} = await pool.query("SELECT * FROM campanha_receita WHERE campanha_id = $1 AND receita_id = $2", [campanhaId, receitaId]);
    return rows[0];
}

export async function findCampanhaDiarioById(diarioId) {
    const {rows} = await pool.query("SELECT * FROM campanha_diario WHERE id = $1", [diarioId]);
    return rows[0];
}

export async function findAllCampanhas() {
    const {rows} = await pool.query("SELECT * FROM campanha WHERE ativo = true", []);
    return rows;
}

export async function findAllCampanhasByUsuarioId(campanhaId) {
    const {rows} = await pool.query("SELECT c.* FROM campanha c INNER JOIN usuario_campanha uc ON c.id = uc.campanha_id WHERE uc.usuario_id = $1", [campanhaId]);
    return rows;
}

export async function findAllDiarioByCampanhaId(campanhaId) {
    const {rows} = await pool.query("SELECT * FROM campanha_diario WHERE campanha_id = $1 AND ativo = true", [campanhaId]);
    return rows;
}

export async function findAllCenasByCampanhaId(campanhaId) {
    const {rows} = await pool.query("SELECT * FROM cena WHERE campanha_id = $1 AND ativo = true", [campanhaId]);
    return rows;
}

export async function findAllCenaObjetosByCenaId(cenaId) {
    const {rows} = await pool.query("SELECT * FROM cena_objeto WHERE cena_id = $1", [cenaId]);
    return rows;
}

export async function findUsuariosByCampanhaId(campanhaId) {
    const {rows} = await pool.query("SELECT u.id, u.apelido FROM usuario u INNER JOIN usuario_campanha uc ON u.id = uc.usuario_id WHERE uc.campanha_id = $1", [campanhaId]);
    return rows;
}

export async function findPersonagemIdByCampanhaId(campanhaId) {
    const {rows} = await pool.query("SELECT personagem_id FROM campanha_personagem WHERE campanha_id = $1", [campanhaId]);
    return rows;
}

export async function findCenaByCampanhaIdAndCenaId(campanhaId, cenaId) {
    const {rows} = await pool.query("SELECT * FROM cena WHERE campanha_id = $1 AND id = $2 AND ativo = true", [campanhaId, cenaId]);
    return rows[0];
}

export async function findCenaObjetoByCenaIdAndObjetoId(cenaId, objetoId) {
    const {rows} = await pool.query("SELECT * FROM cena_objeto WHERE cena_id = $1 AND objeto_id = $2", [cenaId, objetoId]);
    return rows[0];
}

export async function insertCampanha(nome, descricao, capaId) {
    const {rows} = await pool.query("INSERT INTO campanha (nome, descricao, capa_id) VALUES ($1, $2, $3) RETURNING id", [nome, descricao, capaId]);
    return rows[0].id;
}

export async function insertCampanhaReceita(campanhaId, receitaId) {
    const {rows} = await pool.query("INSERT INTO campanha_receita (campanha_id, receita_id) VALUES ($1, $2)", [campanhaId, receitaId]);
    return rows;
}

export async function insertCampanhaDiario(campanhaId, data) {
    const {rows} = await pool.query("INSERT INTO campanha_diario (campanha_id, nome, categoria, descricao, imagem_id) VALUES ($1, $2, $3, $4, $5)", [campanhaId, data.nome, data.categoria, data.descricao, data.imagem_id]);
    return rows;
}

export async function insertCampanhaPersonagem(campanhaId, personagemId) {
    const {rows} = await pool.query("INSERT INTO campanha_personagem (campanha_id, personagem_id) VALUES ($1, $2) RETURNING id", [campanhaId, personagemId]);
    return rows[0].id;
}

export async function insertCena(campanhaId, data) {
    const {rows} = await pool.query("INSERT INTO cena (campanha_id, fundo_id, nome, tipo) VALUES ($1, $2, $3, $4) RETURNING id", [campanhaId, data.fundo_id, data.nome, data.tipo]);
    return rows[0].id;
}

export async function insertCenaObjeto(cenaId, data) {
    const {rows} = await pool.query(
        "INSERT INTO cena_objeto (cena_id, valor, tipo) VALUES ($1, $2, $3) RETURNING objeto_id",
        [cenaId, data.valor, data.tipo]
    );
    return rows[0].objeto_id;
}

export async function updateCampanhaById(keys, values, campanhaId) {
    const {rows} = await pool.query(
        `UPDATE campanha SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length+1} RETURNING id`,
        [...values, campanhaId]
    );
    return rows[0].id;
}

export async function updateCampanhaDiarioById(keys, values, diarioId) {
    const {rows} = await pool.query(
        `UPDATE campanha_diario SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length+1} RETURNING id`,
        [...values, diarioId]
    );
    return rows[0].id;
}

export async function updateCenaByCenaId(keys, values, cenaId) {
    const {rows} = await pool.query(
        `UPDATE cena SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length+1} RETURNING id`,
        [...values, cenaId]
    );
    return rows[0].id;
}

export async function updateCenaObjetoByCenaIdAndObjetoId(keys, values, cenaId, objetoId) {
    const {rows} = await pool.query(
        `UPDATE cena_objeto SET ${escreverCoringasUpdate(keys)} WHERE cena_id = $${keys.length+1} AND objeto_id = $${keys.length+2} RETURNING objeto_id`,
        [...values, cenaId, objetoId]
    );
    return rows[0].objeto_id;
}

export async function deleteCampanhaReceita(campanhaId, receitaId) {
    const {rows} = await pool.query("DELETE FROM campanha_receita WHERE campanha_id = $1 AND receita_id = $2", [campanhaId, receitaId]);
    return rows;
}

export async function deleteCampanhaDiarioById(diarioId) {
    const {rows} = await pool.query("UPDATE campanha_diario SET ativo = false WHERE id = $1", [diarioId]);
    return rows;
}

export async function deleteCenaByCampanhaIdAndCenaId(campanhaId, cenaId) {
    const {rows} = await pool.query("UPDATE cena SET ativo = false WHERE campanha_id = $1 AND id = $2", [campanhaId, cenaId]);
    return rows[0];
}

export async function deleteCenaObjetoByCenaIdAndObjetoId(cenaId, objetoId) {
    const {rows} = await pool.query("DELETE FROM cena_objeto WHERE cena_id = $1 AND objeto_id = $2", [cenaId, objetoId]);
    return rows;
}