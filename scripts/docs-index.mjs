/**
 * Generates skills/shadstack/references/components.md from the source:
 * every public export with its JSDoc, own props (type, default, description) and import path.
 *
 * Source of truth is the code: write JSDoc on components and props, run `npm run docs:index`
 * (part of `npm run build`), and agents get an up-to-date reference inside the npm package.
 */
import { writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "src");
const outFile = join(root, "skills/shadstack/references/components.md");

const entries = [
	{ file: join(srcDir, "index.ts"), importPath: "shadstack" },
	{ file: join(srcDir, "form/index.ts"), importPath: "shadstack/form" },
	{ file: join(srcDir, "table/index.ts"), importPath: "shadstack/table" },
	{ file: join(srcDir, "charts/index.ts"), importPath: "shadstack/charts" },
	{ file: join(srcDir, "editor/index.ts"), importPath: "shadstack/editor" },
	{ file: join(srcDir, "upload/index.ts"), importPath: "shadstack/upload" },
	{ file: join(srcDir, "date/index.ts"), importPath: "shadstack/date" },
	{ file: join(srcDir, "date-field/index.ts"), importPath: "shadstack/date-field" },
	{ file: join(srcDir, "phone/index.ts"), importPath: "shadstack/phone" },
	{ file: join(srcDir, "pdf/index.ts"), importPath: "shadstack/pdf" },
	{ file: join(srcDir, "toast/index.ts"), importPath: "shadstack/toast" },
	{ file: join(srcDir, "carousel/index.ts"), importPath: "shadstack/carousel" },
	{ file: join(srcDir, "command/index.ts"), importPath: "shadstack/command" },
	{ file: join(srcDir, "locales/index.ts"), importPath: "shadstack/locales" }
];

const configPath = ts.findConfigFile(root, ts.sys.fileExists, "tsconfig.json");
const { config } = ts.readConfigFile(configPath, ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);
const program = ts.createProgram(
	entries.map((entry) => entry.file),
	options
);
const checker = program.getTypeChecker();

// TypeScript reports file names with "/" on every OS; on Windows srcDir has "\\"
const srcPrefix = srcDir.replaceAll("\\", "/");
const isOwnDeclaration = (declaration) =>
	declaration &&
	declaration.getSourceFile().fileName.replaceAll("\\", "/").startsWith(srcPrefix);

const docOf = (symbol) =>
	ts.displayPartsToString(symbol.getDocumentationComment(checker)).trim();

const examplesOf = (symbol) =>
	symbol
		.getJsDocTags(checker)
		.filter((tag) => tag.name === "example")
		.map((tag) => ts.displayPartsToString(tag.text).trim());

const summaryOf = (symbol) =>
	docOf(symbol)
		.replace(/\s*\n\s*/g, " ")
		.split(/(?<=\.)\s/)[0] ?? "";

const escapeCell = (text) => text.replace(/\|/g, "\\|").replace(/\n+/g, " ");

const shortType = (text) => (text.length > 90 ? `${text.slice(0, 87)}…` : text);

/** Defaults from `function X({ size = "md" })`. */
function defaultsOf(declaration) {
	const defaults = new Map();
	const parameter = declaration.parameters?.[0];
	if (parameter && ts.isObjectBindingPattern(parameter.name)) {
		for (const element of parameter.name.elements) {
			if (element.initializer) {
				const name = (element.propertyName ?? element.name).getText();
				defaults.set(name, element.initializer.getText());
			}
		}
	}
	return defaults;
}

function propsOf(declaration) {
	const parameter = declaration.parameters?.[0];
	if (!parameter) return { own: [], hasForeign: false };

	const type = checker.getTypeAtLocation(parameter);
	const members = type.isUnion() ? type.types : [type];
	const own = new Map();
	let hasForeign = false;

	for (const member of members) {
		const discriminant = member.getProperty("fieldType");
		const variant = discriminant
			? checker
					.typeToString(checker.getTypeOfSymbol(discriminant))
					.replace(/ \| undefined/g, "")
					.replace(/"/g, "")
			: undefined;
		for (const property of checker.getPropertiesOfType(member)) {
			const propertyDeclaration = property.valueDeclaration ?? property.declarations?.[0];
			if (!isOwnDeclaration(propertyDeclaration)) {
				hasForeign = true;
				continue;
			}
			const name = property.getName();
			const propertyType = checker
				.typeToString(
					checker.getTypeOfSymbolAtLocation(property, propertyDeclaration),
					undefined,
					ts.TypeFormatFlags.NoTruncation
				)
				.replace(/ \| undefined/g, "");
			const previous = own.get(name);
			const types = new Set(previous ? previous.types : []);
			if (name !== "fieldType") types.add(propertyType);
			else if (variant) types.add(`"${variant}"`);
			const variants = new Set(previous ? previous.variants : []);
			if (variant) variants.add(variant);
			own.set(name, {
				name,
				types,
				variants,
				optional:
					(previous?.optional ?? false) ||
					(property.flags & ts.SymbolFlags.Optional) !== 0,
				doc: previous?.doc || docOf(property)
			});
		}
	}

	const allVariants = members.length;
	for (const prop of own.values()) {
		if (allVariants < 2) {
			prop.only = [];
			continue;
		}
		// A prop that exists only in some union members is optional overall and is annotated
		prop.only =
			prop.name !== "fieldType" && prop.variants.size < allVariants
				? [...prop.variants]
				: [];
		if (prop.variants.size < allVariants || prop.name === "fieldType")
			prop.optional = true;
	}
	return { own: [...own.values()], hasForeign };
}

function renderComponent(name, symbol, declaration, importPath) {
	const lines = [`### ${name}`, "", `\`import { ${name} } from "${importPath}";\``, ""];
	const description = docOf(symbol);
	if (description) lines.push(description, "");

	const { own, hasForeign } = propsOf(declaration);
	const defaults = defaultsOf(declaration);

	if (own.length > 0) {
		lines.push("| Prop | Type | Default | Description |", "| --- | --- | --- | --- |");
		for (const prop of own) {
			const type = shortType([...prop.types].join(" | "));
			const only =
				prop.only.length > 0 ? `Only for \`fieldType\`: ${prop.only.join(", ")}. ` : "";
			lines.push(
				`| \`${prop.name}\`${prop.optional ? "" : " *"} | \`${escapeCell(type)}\` | ${
					defaults.has(prop.name) ? `\`${escapeCell(defaults.get(prop.name))}\`` : ""
				} | ${escapeCell(only + prop.doc)} |`
			);
		}
		lines.push("");
	}
	if (hasForeign) {
		lines.push(
			"Also accepts the props of the underlying element / Base UI primitive.",
			""
		);
	}
	for (const example of examplesOf(symbol)) {
		lines.push("```tsx", example.replace(/^```\w*\n?|```$/g, "").trim(), "```", "");
	}
	return lines.join("\n");
}

const sections = [];
const index = [];

for (const entry of entries) {
	const sourceFile = program.getSourceFile(entry.file);
	const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
	const components = [];
	const parts = [];
	const hooks = [];
	const functions = [];
	const values = [];

	for (const exported of checker.getExportsOfModule(moduleSymbol)) {
		const symbol =
			exported.flags & ts.SymbolFlags.Alias
				? checker.getAliasedSymbol(exported)
				: exported;
		const declaration = symbol.valueDeclaration;
		if (!declaration || !isOwnDeclaration(declaration)) continue;

		const name = exported.getName();
		const file = relative(root, declaration.getSourceFile().fileName);

		if (ts.isFunctionDeclaration(declaration)) {
			if (/^use[A-Z]/.test(name)) hooks.push({ name, symbol });
			else if (/^[A-Z]/.test(name)) {
				// Subcomponents without their own JSDoc are listed compactly
				if (docOf(symbol)) components.push({ name, symbol, declaration, file });
				else parts.push({ name, file });
			} else functions.push({ name, symbol });
		} else {
			values.push({ name, symbol });
		}
	}

	const lines = [`## \`${entry.importPath}\``, ""];

	for (const component of components) {
		const family = parts
			.filter((part) => part.file === component.file)
			.map((part) => `\`${part.name}\``);
		lines.push(
			renderComponent(
				component.name,
				component.symbol,
				component.declaration,
				entry.importPath
			)
		);
		if (family.length > 0) lines.push(`Parts: ${family.join(", ")}`, "");
		index.push(
			`| \`${component.name}\` | \`${entry.importPath}\` | ${escapeCell(summaryOf(component.symbol))} |`
		);
	}

	if (hooks.length > 0) {
		lines.push("### Hooks", "");
		for (const hook of hooks)
			lines.push(`- \`${hook.name}\` — ${docOf(hook.symbol).replace(/\n/g, " ")}`);
		lines.push("");
	}
	if (functions.length > 0 || values.length > 0) {
		lines.push("### Utilities and values", "");
		for (const item of [...functions, ...values]) {
			lines.push(
				`- \`${item.name}\`${docOf(item.symbol) ? ` — ${docOf(item.symbol).replace(/\n/g, " ")}` : ""}`
			);
		}
		lines.push("");
	}

	sections.push(lines.join("\n"));
}

const output = [
	"<!-- Generated by scripts/docs-index.mjs — do not edit by hand. Run `npm run docs:index`. -->",
	"",
	"# shadstack — component reference",
	"",
	"Props marked with `*` are required. Server-safe helpers (`cn`, `buttonVariants`, `badgeVariants`, `formatMessage`) are also exported from `shadstack/utils`.",
	"",
	"## Index",
	"",
	"| Component | Import | Summary |",
	"| --- | --- | --- |",
	...index,
	"",
	...sections
].join("\n");

writeFileSync(outFile, `${output.trim()}\n`);
console.log(`docs:index → ${relative(root, outFile)} (${index.length} components)`);
