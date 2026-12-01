/*
 * Importa a versão com Promises do mysql2.
 * É ela que permite usar "await pool.execute(...)" no Repository.
 */
import mysql from "mysql2/promise";

/*
 * Cria o pool de conexões.
 * Os valores vêm do arquivo .env (por isso não ficam no código).
 */
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10
});

/*
 * Testa se o MySQL responde.
 * O server.js chama esta função antes de abrir a porta 3000.
 */
export async function testarConexao() {
    const conexao = await pool.getConnection();
    await conexao.ping();
    conexao.release();
}

/*
 * Exporta o pool para o Repository usar:
 * import pool from "../config/database.js"
 */
export default pool;