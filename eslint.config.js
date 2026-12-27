import eslint from "@eslint/js";
import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";
import tsParser from "@typescript-eslint/parser";

export default [
	{ ignores: ["dist/**", ".astro/**", ".cloudflare/**"] },
	eslint.configs.recommended,
	...tseslint.configs.recommended,
	...astro.configs["flat/recommended"],
	{
		files: ["**/*.astro"],
		languageOptions: {
			parserOptions: {
				parser: tsParser,
			},
		},
	},
	{
		rules: {
			"no-unused-vars": "off",
			"no-var": "off",
			"@typescript-eslint/no-unused-vars": [
				"error",
				{ argsIgnorePattern: "^_" },
			],
		},
	},
];
