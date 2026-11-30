import { sql } from '@vercel/postgres';

export async function getUserByEmail(query: string){
  const search = `${query}`;

  const result = await sql`
    SELECT *
    FROM users
    WHERE email = ${search}
  `;

  return result.rows[0];
}