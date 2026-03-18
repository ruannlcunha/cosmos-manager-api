import { pool } from "../config/database/postgres.js"
import { escreverCoringasUpdate } from "../utils/escrever-coringas.util.js";

export async function findById(usuarioId) {
    const {rows} = await pool.query("SELECT * FROM usuario WHERE id = $1 AND ativo = true", [usuarioId]);
    return rows[0];
}

export async function findAllUsuarios() {
    const {rows} = await pool.query("SELECT * FROM usuario WHERE ativo = true", []);
    return rows;
}

export async function findUsuarioByNomeUsuarioAndSenha(usuario, senha) {
    const {rows} = await pool.query("SELECT * FROM usuario WHERE nome_de_usuario = $1 AND senha = $2", [usuario, senha]);
    return rows[0];
}

export async function findAllPersonagensIdsByUsuarioId(usuarioId) {
    const {rows} = await pool.query("SELECT personagem_id FROM usuario_personagem WHERE usuario_id = $1", [usuarioId]);
    return rows;
}

export async function existsByPersonagemAndUsuario(personagemId, usuarioId) {
    const {rows} = await pool.query("SELECT * FROM usuario_personagem WHERE personagem_id = $1 AND usuario_id = $2", [personagemId, usuarioId]);
    return Boolean(rows[0]);
}

export async function insertUsuario(apelido, nomeDeUsuario, senha, role) {
    const {rows} = await pool.query("INSERT INTO usuario (apelido, nome_de_usuario, senha, role) VALUES ($1, $2, $3, $4) RETURNING id", [apelido, nomeDeUsuario, senha, role]);
    return rows[0].id;
}

export async function insertUsuarioPersonagem(usuarioId, personagemId) {
    const {rows} = await pool.query("INSERT INTO usuario_personagem (usuario_id, personagem_id) VALUES ($1, $2) RETURNING id", [usuarioId, personagemId]);
    return rows[0].id;
}

export async function insertUsuarioCampanha(usuarioId, campanhaId) {
    const {rows} = await pool.query("INSERT INTO usuario_campanha (usuario_id, campanha_id) VALUES ($1, $2) RETURNING id", [usuarioId, campanhaId]);
    return rows[0].id;
}

export async function existsByCampanhaAndUsuario(campanhaId, usuarioId) {
    const {rows} = await pool.query("SELECT * FROM usuario_campanha WHERE campanha_id = $1 AND usuario_id = $2", [campanhaId, usuarioId]);
    return Boolean(rows[0]);
}

export async function updateUsuarioById(keys, values, usuarioId) {
    const {rows} = await pool.query(
        `UPDATE usuario SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length+1} RETURNING id`,
        [...values, usuarioId]
    );
    return rows[0].id;
}