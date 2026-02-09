import { Bot } from "https://deno.land/x/grammy@v1.39.2/mod.ts";
import "jsr:@std/dotenv/load";
import { createUser, getAllUsers } from "./controllers/userController.ts";
import { initDb } from "./config/db.ts";

export const bot = new Bot(Deno.env.get("BOT_TOKEN") || "");

await initDb();

bot.command("start", async (ctx) => await ctx.reply("Hello! 👋"));

bot.command(
	"ping",
	async (ctx) => await ctx.reply(`Pong! ${new Date()} ${Date.now()}`),
);

bot.command("db", async (ctx) => {
	const from = ctx.message?.from!;
	const fakeId = Math.floor(Math.random() * 100000);
	const first_name = from.first_name;
	const telegramId = from.id;

	const user = await createUser(fakeId, first_name, telegramId.toString());
	await ctx.reply(`${user?.name}, ${user?.telegram_id}, ${user?.phone}`);
});

bot.command("users", async (ctx) => {
	const loadingMsg = await ctx.reply("📊 Fetching users 🔄");

	try {
		const users = await getAllUsers();

		let msg = `📋 *${users.length} Users:*\n\n`;
		for (const user of users) {
			msg += `👤 *${user.name}*\n`;
			msg += `🆔 ${user.telegram_id}\n`;
			msg += `📱 ${user.phone}\n\n`;
			// msg += `📅 ${new Date(user.created_at).toLocaleString()}\n\n`;
		}

		await ctx.api.editMessageText(ctx.chat!.id, loadingMsg.message_id!, msg, {
			parse_mode: "Markdown",
		});
	} catch (_error) {
		await ctx.api.editMessageText(
			ctx.chat!.id,
			loadingMsg.message_id!,
			"❌ Failed to fetch users",
		);
	}
});

bot.catch((err) => {
	console.error("Bot error:", err);
});
