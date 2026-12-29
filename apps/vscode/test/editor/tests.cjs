// What runs inside VS Code: see run.ts. It asks for nothing that the real server does not do too, unless IS_FAKE is set.
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vscode = require("vscode");

const project = vscode.workspace.workspaceFolders[0].uri.fsPath;
const isFake = process.env.IS_FAKE === "1";
const uri = name => vscode.Uri.file(path.join(project, name));
const pause = time => new Promise(done => setTimeout(done, time));
async function until(what, ask) {
	for (let i = 0; i < 600; i++) {
		const answer = await ask();
		if (answer) return answer;
		await pause(50);
	}
	throw new Error(`waited too long: ${what}`);
}
const problems = name => vscode.languages.getDiagnostics(uri(name)).filter(({ source }) => /^bloodmoon/i.test(source ?? ""));
const heard = () =>
	fs
		.readFileSync(process.env.FAKE_LOG, "utf8")
		.split("\n")
		.filter(Boolean)
		.map(line => JSON.parse(line));

const tests = {
	async "shows a problem and fixes it"() {
		const document = await vscode.workspace.openTextDocument(uri("a.ts"));
		await vscode.window.showTextDocument(document);
		const [problem] = await until("a problem", () => problems("a.ts").length > 0 && problems("a.ts"));
		assert.equal(document.getText(problem.range), "null");
		const fix = await until("a fix", async () => {
			// VS Code cancels the question when something else about the document changes meanwhile.
			const actions = await vscode.commands.executeCommand("vscode.executeCodeActionProvider", document.uri, problem.range, "quickfix").then(undefined, () => []);
			return actions.find(({ edit, title }) => edit?.has(document.uri) && !/disable/i.test(title));
		});
		await vscode.workspace.applyEdit(fix.edit);
		await until("no problem", () => problems("a.ts").length === 0);
	},

	async "shows what a build refuses"() {
		if (isFake) return;
		const editor = await vscode.window.showTextDocument(uri("a.ts"));
		await editor.edit(edit => edit.insert(new vscode.Position(0, 0), "export const e = (n: number) => n == 1;\n"));
		const [problem] = await until("a refusal", () => problems("a.ts").length > 0 && problems("a.ts"));
		assert.deepEqual([problem.code, editor.document.getText(problem.range)], ["bloodmoon", "n == 1"]);
		await editor.edit(edit => edit.delete(new vscode.Range(0, 0, 1, 0)));
		await until("no refusal", () => problems("a.ts").length === 0);
	},

	async "shows the Luau beside, of the document at hand"() {
		const shown = () => vscode.window.visibleTextEditors.filter(({ document }) => document.uri.scheme === "bloodmoon-luau");
		const shows = (name, part) =>
			until(`${part} in ${name}`, () => shown().some(({ document }) => document.uri.path.endsWith(`/${name}`) && /Compiled/.test(document.getText()) && document.getText().includes(part)));
		const editor = await vscode.window.showTextDocument(uri("b.ts"));
		await vscode.commands.executeCommand("bloodmoon.showLuau");
		await shows("b.luau", "b = 1");
		assert.equal(shown()[0].document.languageId, "lua");
		assert.equal(vscode.window.activeTextEditor.document, editor.document);
		await editor.edit(edit => edit.insert(new vscode.Position(0, 0), "export const first = 3;\n"));
		await shows("b.luau", "first = 3");
		await editor.edit(edit => edit.delete(new vscode.Range(0, 0, 1, 0)));
		await vscode.window.showTextDocument(uri("a.ts"));
		await shows("a.luau", "a = ");
		const tabs = vscode.window.tabGroups.all.flatMap(({ tabs }) => tabs).filter(({ input }) => input.uri?.scheme === "bloodmoon-luau");
		assert.equal(tabs.length, 1);
		await vscode.window.tabGroups.close(tabs);
		await vscode.window.showTextDocument(uri("b.ts"));
		await pause(300);
		assert.equal(shown().length, 0);
	},

	async "formats on save"() {
		const settings = vscode.workspace.getConfiguration("editor", { languageId: "typescript" });
		await settings.update("defaultFormatter", "Rofoundry.bloodmoon", vscode.ConfigurationTarget.Global, true);
		await settings.update("formatOnSave", true, vscode.ConfigurationTarget.Global, true);
		const document = await vscode.workspace.openTextDocument(uri("b.ts"));
		const editor = await vscode.window.showTextDocument(document);
		await until("a formatter", async () => (await vscode.commands.executeCommand("vscode.executeFormatDocumentProvider", document.uri, { tabSize: 4, insertSpaces: false }))?.length > 0);
		// Right after its start, VS Code 1.151 saves without asking any formatter.
		await until("a formatted file", async () => {
			await editor.edit(edit => edit.insert(new vscode.Position(0, 0), `export const c${document.lineCount} = 2 ;\n`));
			await document.save();
			return !fs.readFileSync(document.uri.fsPath, "utf8").includes(" ;");
		});
	},

	async "fixes on save when asked to, before it formats"() {
		const settings = vscode.workspace.getConfiguration("editor", { languageId: "typescript" });
		const document = await vscode.workspace.openTextDocument(uri("b.ts"));
		const editor = await vscode.window.showTextDocument(document);
		const save = async name => {
			assert.ok(await editor.edit(edit => edit.insert(new vscode.Position(0, 0), `export const ${name} = null ;\n`)));
			await until("a save", () => document.save());
			return fs.readFileSync(document.uri.fsPath, "utf8").split("\n")[0];
		};
		assert.equal(await save("off"), "export const off = null;");
		await settings.update("codeActionsOnSave", { "source.fixAll.bloodmoon": "explicit" }, vscode.ConfigurationTarget.Global, true);
		// VS Code asks for the fixes of a save, and cancels that when any extension registers code actions meanwhile, as happens a little after
		// the start. Then it gives up on the save, and says `false`, or it saves without the fixes. So one of a few has to come out right.
		const lines = [];
		while (lines.length < 5 && !lines.at(-1)?.includes("undefined")) lines.push(await save(`on${lines.length}`));
		if (lines.length > 1) console.log(`Fixed at save ${lines.length}: ${lines.join(" ")}`);
		assert.equal(lines.at(-1), `export const on${lines.length - 1} = undefined;`);
		assert.doesNotMatch(document.getText(), /null/);
		await settings.update("codeActionsOnSave", undefined, vscode.ConfigurationTarget.Global, true);
	},

	async "restarts"() {
		await vscode.commands.executeCommand("bloodmoon.restart");
		const editor = await vscode.window.showTextDocument(uri("a.ts"));
		await editor.edit(edit => edit.insert(new vscode.Position(0, 0), "export const d = null;\n"));
		await until("a problem", () => problems("a.ts").length > 0);
	},

	async "passes changed files on"() {
		if (!isFake) return;
		const said = [];
		const write = (name, text = "{}") => {
			fs.mkdirSync(path.dirname(path.join(project, name)), { recursive: true });
			fs.writeFileSync(path.join(project, name), text);
		};
		const names = ["src/new.ts", ".prettierrc", ".prettierrc.json", ".gitignore", "package.yaml", "node_modules/roblox-ts/package.json", "node_modules/new/index.d.ts", "../outside.json"];
		write("folder/inside.ts", "");
		await pause(1000);
		for (const name of names) write(name);
		await pause(2000);
		fs.renameSync(path.join(project, "folder"), path.join(project, "renamed"));
		await pause(2000);
		fs.rmSync(path.join(project, "renamed"), { recursive: true });
		await pause(2000);
		for (const { method, params } of heard()) if (method === "workspace/didChangeWatchedFiles") said.push(...params.changes);
		const root = vscode.Uri.file(project).toString();
		console.log("What the server heard of (1 created, 2 changed, 3 deleted):");
		for (const { uri, type } of said) console.log(`  ${type} ${uri.replace(`${root}/`, "")}`);
		const has = (name, kinds) => said.some(({ uri, type }) => uri === `${root}/${name}` && kinds.includes(type));
		for (const name of names.slice(1, 5)) assert.ok(has(name, [1, 2]), name);
		// Of a new folder, sometimes of the files in it too.
		assert.ok(has("src", [1]), "a new folder");
		assert.ok(has("folder", [3]) && has("renamed", [1]) && has("renamed", [3]), "a folder with another name");
	},
};

exports.run = async () => {
	console.log(`VS Code ${vscode.version}`);
	const failed = [];
	for (const [name, test] of Object.entries(tests)) {
		try {
			await test();
			console.log(`ok   ${name}`);
		} catch (error) {
			failed.push(name);
			console.log(`FAIL ${name}\n${error.stack}`);
		}
	}
	if (failed.length > 0) throw new Error(`failed: ${failed.join(", ")}`);
};
