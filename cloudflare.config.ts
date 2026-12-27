import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "arnabxd-me",
		compatibilityDate: "2026-04-24",
		compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			VIEWS: bindings.kv({
				id: "ef8900cb052a41cc8758b9dd865c1ac4",
			}),
			SESSION: bindings.kv({
				id: "257ea769801447e4a66b63668b5d99a2",
			}),
			ASSETS: bindings.assets(),
			TELEGRAM_BOT_TOKEN: bindings.secret(),
			TELEGRAM_CHAT_ID: bindings.secret(),
		},
	},
});
