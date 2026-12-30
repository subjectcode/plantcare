import mysql from 'mysql2/promise';

export async function getDb() {
  return mysql.createConnection({
    host: process.env.MYSQLHOST,
    port: Number(process.env.MYSQLPORT || 3306),
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD,
    database: process.env.MYSQLDATABASE || 'plantcare',
    ssl: { rejectUnauthorized: false },
    dateStrings: true,
  });
}
