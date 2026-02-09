import { db, initDb } from "../config/db.ts";
import { User } from "../models/types.ts";

export const createUser = async (
	telegramId: number,
	name: string,
	phone: string,
) => {
	await initDb();

	const result = await db`
    INSERT INTO users (telegram_id, name, phone) 
    VALUES (${telegramId}, ${name}, ${phone}) 
    RETURNING *
  `;
	return result[0] as User;
};

export const getUserById = async (id: number) => {
	const result = await db`SELECT * FROM users WHERE id = ${id}`;
	return (result[0] as User) || null;
};

export const getUserByTelegramId = async (telegramId: number) => {
	const result =
		await db`SELECT * FROM users WHERE telegram_id = ${telegramId}`;
	return (result[0] as User) || null;
};

export const getAllUsers = async () => {
	return (
		((await db`SELECT * FROM users ORDER BY created_at DESC`) as User[]) || null
	);
};

export const updateUser = async (id: number, name: string, phone: string) => {
	const result = await db`
    UPDATE users 
    SET name = COALESCE(NULLIF(${name}, null), name),
        phone = COALESCE(NULLIF(${phone}, null), phone)
    WHERE id = ${id}
    RETURNING *
  `;
	return (result[0] as User) || null;
};

export const deleteUser = async (id: number) => {
	const result = await db`DELETE FROM users WHERE id = ${id} RETURNING *`;
	return result.length > 0;
};
