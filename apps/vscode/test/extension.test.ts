// The extension as it ships, in a window without a display, with a server that only plays its part (`server.cjs`).
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { describe, type TestContext, test } from "node:test";
import { setTimeout as pause } from "node:timers/promises";
import { type Files, flat, folder, write } from "./folders.ts";
import { type Editor, openWindow, type Window } from "./load.ts";

const SERVER = fs.readFileSync(path.join(import.meta.dirname, "server.cjs"), "utf8");
const SYSTEM = `${process.platform}-${process.arch}`;
const PROGRAM = `node_modules/@rofoundry/bloodmoon-${SYSTEM}/bloodmoon`;
const PROJECT: Files = { "package.json": '{ "devDependencies": { "roblox-ts": "3.0.0" } }', "package-lock.json": "", "a.ts": "export const a = null;\n", "b.ts": "" };
const INSTALLED: Files = { ...PROJECT, ...flat(SYSTEM, SERVER) };

interface Note {
	pid: number;
	event: "start" | "end" | "message";
	method?: string;
	params?: any;
}

/** Waits until `ask` has an answer. */
async function until<T>(what: string, ask: () => T | undefined | false): Promise<T> {
	for (let i = 0; i < 1000; i++) {
		const answer = ask();
		if (answer !== undefined && answer !== false) return answer;
		await pause(10);
	}
	throw new Error(`waited too long: ${what}`);
}

function isAlive(pid: number): boolean {
	try {
		process.kill(pid, 0);
		return true;
	} catch {
		return false;
	}
}

/** A window on a folder with these files, where the server behaves as `fake` says. */
function setUp(t: TestContext, files: Files, { fake = "", settings = {}, more = [] }: { fake?: string; settings?: Record<string, unknown>; more?: Files[] } = {}) {
	const root = folder(t, files);
	const log = path.join(folder(t, {}), "log");
	process.env.FAKE = fake;
	process.env.FAKE_LOG = log;
	const window = openWindow({ folders: [root, ...more.map(files => folder(t, files))], settings });
	const notes = (): Note[] => (fs.existsSync(log) ? fs.readFileSync(log, "utf8").split("\n").filter(Boolean).map(line => JSON.parse(line) as Note) : []);
	const servers = (): number[] => notes().flatMap(({ event, pid }) => (event === "start" ? pid : []));
	t.after(async () => {
		await window.extension.deactivate();
		assert.deepEqual(servers().filter(isAlive), [], "a server is left");
	});
	const heard = (method: string, pid?: number): any[] => notes().flatMap(note => (note.method === method && (pid === undefined || note.pid === pid) ? note.params : []));
	return { ...window, root, notes, servers, heard, start: () => window.extension.activate(window.context) };
}

const ready = ({ seen }: Window, version = "0.9.0"): Promise<unknown> => until("the server is ready", () => seen.status?.detail === version);
const wrong = ({ seen }: Window): Promise<unknown> => until("something is wrong", () => seen.status?.severity === 2);

/** No server started before the one before had ended. */
function assertOneAtATime(notes: Note[]): void {
	let running: number | undefined;
	for (const { event, pid } of notes) {
		if (event === "start") {
			assert.ok(running === undefined || !isAlive(running), "two servers at once");
			running = pid;
		} else if (event === "end" && pid === running) running = undefined;
	}
}

// The server is a script, which Windows does not start as a program.
describe("the extension", { skip: process.platform === "win32" }, () => {
	test("starts the server of the project, and shows its problems", async t => {
		const it = setUp(t, INSTALLED);
		it.start();
		it.act.open(path.join(it.root, "a.ts"));
		await ready(it);
		const file = path.join(it.root, "a.ts");
		assert.deepEqual(await until("a problem", () => it.seen.diagnostics.get(file)?.map(({ message }) => message)), ["Don't use null"]);
		assert.equal(it.seen.formatters, 1);
		assert.equal(it.seen.status?.busy, false);
		assert.deepEqual(it.seen.messages, []);

		const [asked] = it.heard("initialize");
		assert.deepEqual(asked.initializationOptions, { lint: true, format: true, typeErrors: true });
		assert.equal(asked.processId, process.pid);
		assert.deepEqual(asked.workspaceFolders.map(({ uri }: { uri: string }) => uri), [new URL(`file://${it.root}`).href]);
	});

	test("tells the server of typing and of changed files", async t => {
		const it = setUp(t, INSTALLED);
		it.start();
		const document = it.act.open(path.join(it.root, "a.ts"));
		await ready(it);
		document.type("export const a = 1;\n");
		await until("no problem", () => it.seen.diagnostics.get(path.join(it.root, "a.ts"))?.length === 0);
		const at = (name: string): string => path.join(it.root, name);
		it.act.touch(at("tsconfig.json"));
		it.act.create(at("node_modules"));
		it.act.create(at("a.ts"));
		it.act.remove(at("gone.folder"));
		it.act.remove(at(".git/index.lock"));
		const [{ changes }] = await until("changed files", () => it.heard("workspace/didChangeWatchedFiles").length > 0 && it.heard("workspace/didChangeWatchedFiles"));
		// Of what was created only folders, as another watcher tells of the files.
		const uri = (name: string): string => new URL(`file://${at(name)}`).href;
		assert.deepEqual(changes, [{ uri: uri("tsconfig.json"), type: 2 }, { uri: uri("node_modules"), type: 1 }, { uri: uri("gone.folder"), type: 3 }]);
		assert.ok(it.seen.watched.includes("**/*.{ts,tsx,json}"));
	});

	test("says when type errors stop a build of the file at hand", async t => {
		const it = setUp(t, INSTALLED);
		it.start();
		const document = it.act.open(path.join(it.root, "a.ts"));
		await ready(it);
		document.type("WRONG WRONG");
		await until("the count", () => it.seen.status?.detail === "0.9.0: a build stops at 2 type errors in this file");
		assert.equal(it.seen.status?.severity, 1);
		// The other one has none.
		it.act.open(path.join(it.root, "b.ts"));
		assert.deepEqual([it.seen.status?.detail, it.seen.status?.severity], ["0.9.0", 0]);
	});

	test("has one server for a window of several folders", async t => {
		const it = setUp(t, INSTALLED, { more: [INSTALLED, PROJECT] });
		it.start();
		it.act.open(path.join(it.root, "a.ts"));
		it.act.open(path.join(it.root, "b.ts"));
		it.act.focus();
		await ready(it);
		await it.extension.deactivate();
		assert.equal(it.servers().length, 1);
		assert.equal(it.heard("initialize")[0].workspaceFolders.length, 3);
	});

	test("is silent where there is no project", async t => {
		const it = setUp(t, { "package.json": '{ "dependencies": { "react": "19.0.0" } }', "a.ts": "null", ...flat(SYSTEM, SERVER) });
		it.start();
		it.act.open(path.join(it.root, "a.ts"));
		it.act.focus();
		it.act.set("bloodmoon.lint.enable", false);
		await pause(200);
		assert.deepEqual({ servers: it.servers(), messages: it.seen.messages, status: it.seen.status, watched: it.seen.watched }, { servers: [], messages: [], status: undefined, watched: [] });
		await it.act.run("bloodmoon.restart");
		assert.deepEqual(it.seen.messages, ["There is no roblox-ts or Bloodmoon project here."]);
	});

	test("starts for a file in a project that is no folder of the window", async t => {
		const it = setUp(t, { "a.ts": "" });
		const other = folder(t, INSTALLED);
		it.start();
		it.act.open(path.join(it.root, "a.ts"));
		it.act.open(path.join(other, "a.ts"), "typescriptreact");
		await ready(it);
	});

	test("says once how to install Bloodmoon, and starts it when it is there", async t => {
		const it = setUp(t, PROJECT);
		it.seen.choose = "Copy Command";
		it.start();
		await wrong(it);
		it.act.open(path.join(it.root, "a.ts"));
		it.act.focus();
		await pause(100);
		assert.deepEqual(it.seen.messages, ["Bloodmoon is not installed in this project. Install it with: npm install --save-dev bloodmoon@latest"]);
		assert.equal(it.seen.clipboard, "npm install --save-dev bloodmoon@latest");
		write(it.root, flat(SYSTEM, SERVER));
		it.act.focus();
		await ready(it);
		assert.equal(it.seen.status?.severity, 0);
	});

	test("says how to update a Bloodmoon without a server, and takes the new one", async t => {
		const { "package-lock.json": _, ...files } = INSTALLED;
		const it = setUp(t, { ...files, "yarn.lock": "" }, { fake: "old" });
		it.start();
		await wrong(it);
		it.act.open(path.join(it.root, "a.ts"));
		it.act.focus();
		await pause(200);
		assert.deepEqual(it.seen.messages, ["Bloodmoon 0.9.0 in this project is too old for editors. Update it with: yarn add --dev bloodmoon@latest"]);
		process.env.FAKE = "";
		write(it.root, { [PROGRAM]: { program: `${SERVER}\n` } });
		it.act.focus();
		await ready(it);
	});

	test("says when the server does not start, and does not try for ever", async t => {
		const it = setUp(t, INSTALLED, { fake: "broken" });
		it.start();
		await wrong(it);
		it.act.focus();
		await pause(200);
		assert.deepEqual(it.seen.messages, ["Bloodmoon's server did not start (code 101). Its output says more."]);
		assert.ok(it.seen.log.some(line => line.includes("panic: nothing works")));
		assert.equal(it.servers().length, 1);
	});

	test("says when the program of the setting cannot be started", async t => {
		const it = setUp(t, { ...INSTALLED, "tools/bloodmoon": { program: "#!/no/such/shell\n" } }, { settings: { "bloodmoon.path": "tools/bloodmoon" } });
		it.start();
		await wrong(it);
		assert.match(it.seen.messages[0] ?? "", /did not start \(spawn .* ENOENT\)/);
		it.act.set("bloodmoon.path", "");
		await ready(it);
	});

	test("a changed setting starts another server, once the old one is gone", async t => {
		const it = setUp(t, INSTALLED);
		it.start();
		it.act.open(path.join(it.root, "a.ts"));
		await ready(it);
		await until("a problem", () => it.seen.diagnostics.size > 0);
		it.act.set("bloodmoon.lint.enable", false);
		it.act.set("bloodmoon.format.enable", false);
		// The second one may be stopped before it has heard anything.
		await until("the third server", () => it.servers().length === 3);
		await ready(it);
		assert.deepEqual(it.heard("initialize").at(-1).initializationOptions, { lint: false, format: false, typeErrors: true });
		assert.equal(it.seen.diagnostics.size, 0);
		assert.equal(it.seen.formatters, 0);
		assert.ok(it.notes().some(({ method, pid }) => method === "exit" && pid === it.servers()[0]));
		assertOneAtATime(it.notes());
	});

	test("the setting trace.server writes the messages to the output", async t => {
		const it = setUp(t, INSTALLED, { settings: { "bloodmoon.trace.server": "verbose" } });
		it.start();
		await ready(it);
		assert.ok(it.seen.log.some(line => line.includes("Received response 'initialize")));
		const quiet = setUp(t, INSTALLED);
		quiet.start();
		await ready(quiet);
		assert.ok(!quiet.seen.log.some(line => line.includes("Received response")));
	});

	test("restarts a server that ignores shutdown, by force, and never has two", async t => {
		const it = setUp(t, INSTALLED, { fake: "deaf" });
		it.start();
		await ready(it);
		const before = Date.now();
		const restarts = [it.act.run("bloodmoon.restart"), it.act.run("bloodmoon.restart")];
		await until("it was asked to end", () => it.notes().some(({ method }) => method === "shutdown"));
		assert.equal(it.servers().length, 1);
		process.env.FAKE = "";
		await Promise.all(restarts);
		await ready(it);
		assert.ok(Date.now() - before >= 2000);
		assert.equal(it.servers().length, 3);
		assertOneAtATime(it.notes());
	});

	test("restarts a server that has not answered yet", async t => {
		const it = setUp(t, INSTALLED, { fake: "dumb" });
		it.start();
		await until("the first server", () => it.notes().some(({ method }) => method === "initialize"));
		assert.deepEqual([it.seen.status?.detail, it.seen.status?.busy], ["starting", true]);
		process.env.FAKE = "";
		await it.act.run("bloodmoon.restart");
		await ready(it);
		assert.deepEqual(it.seen.messages, []);
		assertOneAtATime(it.notes());
	});

	test("starts a server that died again, and gives up at the fifth time", async t => {
		const it = setUp(t, INSTALLED);
		it.start();
		const document = it.act.open(path.join(it.root, "a.ts"));
		await ready(it);
		document.type("DIE");
		await wrong(it);
		assert.equal(it.servers().length, 5);
		assert.deepEqual(it.seen.messages, ["Bloodmoon's server ended 5 times within three minutes (code 101), and is not started again. Its output says more."]);
		assert.equal(it.seen.diagnostics.size, 0);
		it.act.focus();
		await pause(100);
		assert.equal(it.servers().length, 5);
		document.type("export const a = 1;\n");
		await it.act.run("bloodmoon.restart");
		await ready(it);
		assertOneAtATime(it.notes());
	});

	test("a server that dies once is back, with what is open", async t => {
		const it = setUp(t, INSTALLED);
		it.start();
		it.act.open(path.join(it.root, "a.ts"));
		await ready(it);
		await until("a problem", () => it.seen.diagnostics.size > 0);
		const [first] = it.servers();
		process.kill(first!, "SIGKILL");
		const second = await until("the second server", () => it.servers()[1]);
		await until("the file again", () => it.heard("textDocument/didOpen", second).length > 0);
		await ready(it);
		assert.deepEqual(it.seen.messages, []);
	});

	test("ends the server with the window, also one that ignores shutdown", async t => {
		for (const fake of ["", "deaf", "dumb"]) {
			const it = setUp(t, INSTALLED, { fake });
			it.start();
			if (fake === "dumb") await until("the server", () => it.notes().some(({ method }) => method === "initialize"));
			else await ready(it);
			const before = Date.now();
			await it.extension.deactivate();
			assert.deepEqual(it.servers().map(isAlive), [false]);
			// VS Code waits five seconds for all extensions together.
			assert.ok(Date.now() - before < 3500);
			it.act.focus();
			await it.act.run("bloodmoon.restart");
			assert.equal(it.servers().length, 1);
		}
	});

	test("the server ends when VS Code is killed", async t => {
		const it = setUp(t, INSTALLED);
		const host = spawn(process.execPath, [...process.execArgv, path.join(import.meta.dirname, "host.ts"), it.root], { stdio: "inherit" });
		t.after(() => host.kill("SIGKILL"));
		await until("the file", () => it.heard("textDocument/didOpen").length > 0);
		const [server] = it.servers();
		assert.ok(isAlive(server!));
		host.kill("SIGKILL");
		await until("the end of the server", () => !isAlive(server!));
	});

	test("shows the Luau beside, and follows the cursor and the document at hand", async t => {
		const it = setUp(t, { ...INSTALLED, "a.ts": "one\ntwo\n", "b.ts": "three MACRO\n" });
		it.start();
		const document = it.act.open(path.join(it.root, "a.ts"));
		await ready(it);
		assert.equal(it.seen.context["bloodmoon.isRunning"], true);
		const beside = () => it.vscode.window.visibleTextEditors.find(({ viewColumn }) => viewColumn === 2)!;
		const source = () => it.vscode.window.visibleTextEditors.find(({ viewColumn }) => viewColumn === 1)!;
		const shows = (text: string) => until(`the Luau ${text}`, () => (beside() as Editor | undefined)?.document.getText() === text);

		await it.act.run("bloodmoon.showLuau");
		await shows("-- Compiled\none\ntwo\n");
		assert.match(beside().document.uri.toString(), /^bloodmoon-luau:.*\/a\.luau$/);
		assert.equal(beside().document.languageId, "lua");
		assert.deepEqual(it.seen.notes(), []);
		it.act.click(1, 2);
		assert.deepEqual([beside().marked, beside().revealed], [[[3, 3]], 3]);
		it.act.click(2, 2);
		assert.deepEqual([source().marked, source().revealed, beside().marked], [[[1, 1]], 1, []]);
		it.act.goTo(2, 3);
		assert.deepEqual([source().marked, source().revealed], [[[2, 2]], 2]);
		it.act.goTo(1, 1);
		assert.deepEqual(beside().marked, [[2, 2]]);

		document.type("one\nWRONG\n");
		await until("a note", () => it.seen.notes()[0] === "A build stops. This is the Luau from before.");
		assert.equal(beside().document.getText(), "-- Compiled\none\ntwo\n");
		document.type("one\n");
		await shows("-- Compiled\none\n");
		assert.deepEqual(it.seen.notes(), []);

		it.act.open(path.join(it.root, "b.ts"));
		await shows("-- Compiled\nthree MACRO\n");
		assert.match(it.seen.notes()[0] ?? "", /^A transformer/);

		// Another server is asked again, and nobody asks once the view is closed.
		await it.act.run("bloodmoon.restart");
		await ready(it);
		const [, second] = it.servers();
		await until("the new server is asked", () => it.heard("bloodmoon/showLuau", second).length === 1);
		it.act.closeBeside();
		await until("the server hears of the end", () => it.heard("bloodmoon/showLuau", second).length === 2);
		assert.deepEqual(it.heard("bloodmoon/showLuau", second).map(({ uri }) => uri), [new URL(`file://${path.join(it.root, "b.ts")}`).href, undefined]);
	});
});
