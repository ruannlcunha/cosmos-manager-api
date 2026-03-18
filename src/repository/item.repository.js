import { pool } from "../config/database/postgres.js"
import { escreverCoringasUpdate } from "../utils/escrever-coringas.util.js";


export async function findItemById(itemId) {
    const {rows} = await pool.query("SELECT * FROM item WHERE id = $1 AND ativo = true", [itemId]);
    return rows[0];
}

export async function findAllItens() {
    const {rows} = await pool.query("SELECT * FROM item WHERE ativo = true", []);
    return rows;
}

export async function findAllItensByNome(nome) {
    const {rows} = await pool.query("SELECT * FROM item WHERE nome like $1 AND ativo = true", [`%${nome}%`]);
    return rows;
}

export async function insertItem(nome, descricao, custo, imagemId) {
    const { rows } = await pool.query(
        "INSERT INTO item (nome, descricao, custo, imagem_id) VALUES ($1, $2, $3, $4) RETURNING id",
        [nome, descricao, custo, imagemId]);
    return rows[0].id;
}

export async function updateItemById(keys, values, itemId) {
    const { rows } = await pool.query(
        `UPDATE item SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length + 1} RETURNING id`,
        [...values, itemId]
    );
    return rows[0].id;
}

export async function deleteItemById(itemId) {
    const { rows } = await pool.query(
        `UPDATE item SET ativo = false WHERE id = $1`,
        [itemId]
    );
    return rows;
}