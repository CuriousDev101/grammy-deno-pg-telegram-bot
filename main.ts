// main.ts (Deno Deploy entrypoint)
import { webhookCallback } from "https://deno.land/x/grammy@v1.39.2/mod.ts";
// import { Bot } from "https://deno.land/x/grammy@v1.39.2/mod.ts";
import { bot } from "./bot.ts";

const handleUpdate = webhookCallback(bot, "std/http");

Deno.serve(async (req) => {
	try {
		return await handleUpdate(req);
	} catch (err) {
		console.error(err);
		return new Response("OK", { status: 200 });
	}
});
