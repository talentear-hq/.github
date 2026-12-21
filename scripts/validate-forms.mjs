import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import Ajv from "ajv";
import { parse as parseYaml } from "yaml";

const directories = [".github/ISSUE_TEMPLATE", ".github/DISCUSSION_TEMPLATE"];
const cache = ".schema-cache";
const validators = new Map();

/** @param {string} schemaName */
async function getValidator(schemaName) {
	if (validators.has(schemaName)) {
		return validators.get(schemaName);
	}

	const schemaFile = path.join(cache, `${schemaName}.json`);
	let schema;

	try {
		schema = await readFile(schemaFile, "utf8");
	} catch (error) {
		if (!(error instanceof Error) || !("code" in error) || error.code !== "ENOENT") {
			throw error;
		}

		const response = await fetch(`https://www.schemastore.org/${schemaName}.json`);

		if (!response.ok) {
			throw new Error(`Failed to download ${schemaName}: ${response.status}`);
		}

		schema = await response.text();
		JSON.parse(schema);
		await mkdir(cache, { recursive: true });
		await writeFile(schemaFile, schema);
	}

	const validate = new Ajv({ allErrors: true, strict: false }).compile(JSON.parse(schema));
	validators.set(schemaName, validate);
	return validate;
}

/** @param {string} file */
function getSchemaName(file) {
	if (path.basename(path.dirname(file)) === "DISCUSSION_TEMPLATE") {
		return "github-discussion";
	}

	return path.basename(file) === "config.yml" ? "github-issue-config" : "github-issue-forms";
}

const files = process.argv.slice(2);

if (files.length === 0) {
	for (const directory of directories) {
		const names = await readdir(directory);
		files.push(
			...names
				.filter((name) => name.endsWith(".yml"))
				.map((name) => path.join(directory, name)),
		);
	}
}

let failed = false;

for (const file of files) {
	const validate = await getValidator(getSchemaName(file));

	try {
		if (!validate(parseYaml(await readFile(file, "utf8")))) {
			console.error(`${file}: ${JSON.stringify(validate.errors, null, 2)}`);
			failed = true;
		}
	} catch (error) {
		console.error(`${file}: ${error instanceof Error ? error.message : String(error)}`);
		failed = true;
	}
}

if (failed) {
	process.exitCode = 1;
}
