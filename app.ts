import { log } from "node:console";
import { initDb } from "./config/db.ts";
import {
	createUser,
	getAllUsers,
	getUserById,
} from "./controllers/userController.ts";

await initDb();

const createduser = await createUser(
	Math.floor(Math.random() * 10000),
	"grammy-deno-pg-telegram-bot",
	"+25193434434",
);

const user = await getUserById(1);
const users = await getAllUsers();

log(createduser);
log(user);
log(users);
