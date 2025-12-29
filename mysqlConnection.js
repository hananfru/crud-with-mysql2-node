import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
    user: 'root',
});

export async function initDb(db) {
    await pool.query(`create database if not exists ${db}`);
    await pool.query(`use ${db}`);
}

export async function initUsersTable() {
    await pool.execute(`create table if not exists users (
        id int primary key auto_increment,
        username varchar(30) unique,
        password varchar(100) not null
        )`);
}

export async function createUser(username, password) {
    await pool.execute(`insert into users (username, password) values (?, ?)`, [username, password]);
}

export async function getUserById(id) {
    await pool.execute('Select id,username from users where id = ?', [id]);
}

export async function updateUser(data, id) {
    const keys = Object.keys(data);
    const values = Object.values(data);
    let query = 'Update users set'
    for (const key of keys) {
        query += ` ${key} = ?,`
    }
    query = query.slice(0, query.length - 1) + ' where id = ?'
    await pool.execute(query, [...values, id]);
    return await getUserById(id);
}

export async function deleteUser(id) {
    return pool.execute(`DELETE from users where id = ?`, [id]);
}

await initDb('mymysqlemo');
await initUsersTable();
await createUser("hanan2", '12345');
console.log(await getUserById(1));
console.log(await updateUser({ username: "barak", password: "11" }, 1));
await deleteUser(1)
console.log(await pool.execute('select * from users'));

