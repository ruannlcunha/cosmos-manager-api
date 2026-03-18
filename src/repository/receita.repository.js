import { pool } from "../config/database/postgres.js"


export async function findReceitaById(receitaId) {
    const {rows} = await pool.query("SELECT * FROM receita WHERE id = $1", [receitaId]);
    return rows[0];
}

export async function findAllReceitas() {
    const {rows} = await pool.query("SELECT * FROM receita", []);
    return rows;
}

export async function findAllReceitaByCampanhaId(campanhaId) {
    const {rows} = await pool.query("SELECT r.* FROM receita r INNER JOIN campanha_receita cr ON r.id = cr.receita_id WHERE cr.campanha_id = $1", [campanhaId]);
    return rows;
}

export async function insertReceita(nome, custo, efeito, imagem_id) {
    const {rows} = await pool.query("INSERT INTO receita (nome, custo, efeitos, imagem_id) VALUES ($1, $2, $3, $4) RETURNING id", [nome, custo, efeito, imagem_id]);
    return rows[0].id;
}