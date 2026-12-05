import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config();

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error('[ERRO] DATABASE_URL não definida no arquivo .env');
}

export const sql = neon(connectionString || '');

export async function testDbConnection() {
  try {
    const result = await sql`SELECT NOW() as current_time`;
    console.log('[Neon DB] Conectado com sucesso:', result[0]?.current_time);
    return true;
  } catch (error) {
    console.error('[Neon DB] Falha na conexão:', error);
    return false;
  }
}
