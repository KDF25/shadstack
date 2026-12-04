/**
 * shadstack ESLint preset (flat config).
 *
 *   import shadstack from "shadstack/eslint";
 *   export default [...shadstack, ...yourConfig];
 *
 * Forbids importing the primitives shadstack is built on, so people and AI agents use the kit
 * instead of re-creating components next to it. If your config already sets
 * `no-restricted-imports`, merge the paths below into it — ESLint does not merge rule options.
 */
const message =
	"Use the shadstack component instead (see node_modules/shadstack/skills/shadstack/SKILL.md).";

export const restrictedImports = {
	paths: [
		{ name: "@base-ui/react", message },
		{ name: "radix-ui", message }
	],
	patterns: [{ group: ["@base-ui/react/*", "@radix-ui/*"], message }]
};

export default [
	{
		name: "shadstack/restricted-imports",
		rules: {
			"no-restricted-imports": ["error", restrictedImports]
		}
	}
];
