import { pool } from "../config/database/postgres.js"

export async function findImagemById(imagemId) {
    const {rows} = await pool.query("SELECT * FROM imagem WHERE id = $1", [imagemId]);
    return rows[0];
}

export async function insertImagem(src, alt) {
    const {rows} = await pool.query("INSERT INTO imagem (src, alt) VALUES ($1, $2) RETURNING id", [src, alt]);
    return rows[0].id;
}

export async function deleteImagem(imagemId) {
    const {rows} = await pool.query("UPDATE imagem SET ativo = false WHERE id = $1 RETURNING id", [imagemId]);
    return rows[0];
}