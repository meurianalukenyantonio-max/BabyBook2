import pool from "./db.js";

export async function create({ idBebe, idMarco = null, urlImagem, legenda }) {
  const sql = `
    INSERT INTO fotografias (id_bebe, id_marco, url_imagem, legenda)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;
  const result = await pool.query(sql, [idBebe, idMarco, urlImagem, legenda]);
  return result.rows[0];
}

export async function findAllByBebe(idBebe) {
  const sql = `
    SELECT id_fotografia, id_bebe, id_marco, url_imagem, legenda, data_foto
    FROM fotografias
    WHERE id_bebe = $1
    ORDER BY data_foto DESC, id_fotografia DESC
  `;
  const result = await pool.query(sql, [idBebe]);
  return result.rows;
}

export async function findById(id) {
  const sql = `
    SELECT id_fotografia, id_bebe, id_marco, url_imagem, legenda, data_foto
    FROM fotografias
    WHERE id_fotografia = $1
  `;
  const result = await pool.query(sql, [id]);
  return result.rows[0] ?? null;
}

export async function updateById(id, { idMarco = null, urlImagem, legenda }) {
  const sql = `
    UPDATE fotografias
    SET id_marco = $1, url_imagem = $2, legenda = $3
    WHERE id_fotografia = $4
    RETURNING *
  `;
  const result = await pool.query(sql, [idMarco, urlImagem, legenda, id]);
  return result.rows[0] ?? null;
}

export async function remove(id) {
  const sql = `
    DELETE FROM fotografias
    WHERE id_fotografia = $1
    RETURNING id_fotografia
  `;
  const result = await pool.query(sql, [id]);
  return result.rowCount === 1;
}