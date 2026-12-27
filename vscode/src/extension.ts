// The extension: when a server runs, and what the user sees of it. One server serves the whole window.
import * as fs from "node:fs";
import * as path from "node:path";
import { type Command, commands, env, type ExtensionContext, type FileSystemWatcher, languages, LanguageStatusSeverity, type LanguageStatusItem, type LogOutputChannel, type TextDocument, window, workspace } from "vscode";
import { watch } from "./files.ts";
import { findProgram, type Program } from "./program.ts";
import { LuauView } from "./luau.ts";
import { installCommand, projectAround } from "./project.ts";
import { DOCUMENTS, type End, Server } from "./server.ts";

/** A server that ends by itself this many times in this many milliseconds is not started again. */
const DEATHS = 5;
const WHILE = 3 * 60_000;

const SHOW: Command = { title: "Show Output", command: "bloodmoon.showOutput" };
const RESTART: Command = { title: "Restart Server", command: "bloodmoon.restart" };

let running: Bloodmoon | undefined;

export function activate(context: ExtensionContext): void {
	running = new Bloodmoon(context);
	void running.look();
}

export function deactivate(): Promise<void> | undefined {
	return running?.close();
}

class Bloodmoon {
	readonly #context: ExtensionContext;
	readonly #log: LogOutputChannel;
	#watchers: FileSystemWatcher[] = [];
	#status: LanguageStatusItem | undefined;
	#server: Server | undefined;
	/** What was started last, running or not, as `stamp` has it. */
	#started: { program: Program; stamp: string } | undefined;
	/** The version of the server that runs, once it has answered. */
	#version: string | undefined;
	/** By open document: how many type errors a build would stop at. */
	readonly #typeErrors = new Map<string, number>();
	readonly #luau = new LuauView(uri => {
		if (this.#version !== undefined) this.#server?.showLuau(uri);
	}, isOurs);
	/** When servers ended by themselves. */
	#deaths: number[] = [];
	/** Whatever starts or stops a server waits for the one before. */
	#queue: Promise<void> = Promise.resolve();
	#isClosed = false;

	constructor(context: ExtensionContext) {
		this.#context = context;
		this.#log = window.createOutputChannel("Bloodmoon", { log: true });
		context.subscriptions.push(
			this.#log,
			this.#luau,
			commands.registerCommand("bloodmoon.showLuau", () => this.#luau.open()),
			commands.registerCommand(SHOW.command, () => this.#log.show()),
			commands.registerCommand(RESTART.command, () => this.look("asked")),
			workspace.onDidChangeConfiguration(change => {
				if (change.affectsConfiguration("bloodmoon")) void this.look("changed");
			}),
			// An install or an update of the program shows when one of these happens. They cost some looks at the disk.
			workspace.onDidOpenTextDocument(document => {
				if (isOurs(document)) void this.look();
			}),
			workspace.onDidCloseTextDocument(({ uri }) => this.#typeErrors.delete(uri.toString())),
			workspace.onDidChangeWorkspaceFolders(() => this.look()),
			window.onDidChangeActiveTextEditor(() => this.#showReady()),
			window.onDidChangeWindowState(({ focused }) => {
				if (focused) void this.look();
			}),
		);
	}

	/**
	 * Starts the server when there is none and there should be one, and starts it again when its program is another one now.
	 * With a reason, it starts it again in any case.
	 */
	look(reason?: "changed" | "asked"): Promise<void> {
		this.#queue = this.#queue.then(() => this.#look(reason)).catch((error: Error) => this.#log.error(error));
		return this.#queue;
	}

	async close(): Promise<void> {
		this.#isClosed = true;
		await Promise.all([this.#queue, this.#stop()]);
	}

	async #look(reason: "changed" | "asked" | undefined): Promise<void> {
		if (this.#isClosed) return;
		if (reason === undefined && this.#started !== undefined && this.#started.stamp === stamp(this.#started.program)) return;
		const folders = (workspace.workspaceFolders ?? []).filter(({ uri }) => uri.scheme === "file").map(({ uri }) => uri.fsPath);
		const open = [window.activeTextEditor?.document, ...workspace.textDocuments];
		const starts = [...folders, ...open.flatMap(document => (document !== undefined && isOurs(document) ? path.dirname(document.uri.fsPath) : []))];
		const project = starts.map(projectAround).find(folder => folder !== undefined);
		if (project === undefined) {
			await this.#stop();
			this.#started = undefined;
			this.#status?.dispose();
			this.#status = undefined;
			if (reason === "asked") void window.showInformationMessage("There is no roblox-ts or Bloodmoon project here.");
			return;
		}

		const settings = workspace.getConfiguration("bloodmoon");
		const system = { platform: process.platform, arch: process.arch, path: process.env.PATH ?? "" };
		const { program, problem } = findProgram({ setting: settings.get("path", ""), base: folders[0], starts, system });
		if (program === undefined) {
			// While a package manager installs, there is no program for a moment.
			if (reason === undefined && this.#server !== undefined) return;
			await this.#stop();
			this.#started = undefined;
			const command = installCommand(project);
			if (problem === undefined) this.#tell(`Bloodmoon is not installed in this project. Install it with: ${command}`, reason, command);
			else this.#tell(problem, reason);
			return;
		}

		await this.#stop();
		if (this.#isClosed) return;
		if (reason !== undefined) this.#deaths = [];
		this.#start(program, project);
	}

	#start(program: Program, project: string): void {
		const settings = workspace.getConfiguration("bloodmoon");
		if (this.#watchers.length === 0) {
			this.#watchers = watch();
			this.#context.subscriptions.push(...this.#watchers);
		}
		this.#started = { program, stamp: stamp(program) };
		this.#log.info(`Starting ${program.path} (from the ${program.from})`);
		this.#show({ detail: "starting", isBusy: true, command: SHOW });
		const server = new Server({
			program: program.path,
			folder: project,
			lint: settings.get("lint.enable", true),
			format: settings.get("format.enable", true),
			trace: settings.get("trace.server", "off") !== "off",
			log: this.#log,
			watchers: this.#watchers,
			onTypeErrors: (uri, count) => {
				if (this.#server !== server) return;
				this.#typeErrors.set(uri, count);
				this.#showReady();
			},
			onLuau: luau => {
				if (this.#server === server) this.#luau.hear(luau);
			},
		});
		this.#server = server;
		server.ready.then(
			version => {
				if (this.#server !== server) return;
				this.#version = version ?? program.version ?? "ready";
				this.#showReady();
				this.#luau.again();
				void commands.executeCommand("setContext", "bloodmoon.isRunning", true);
			},
			(error: unknown) => {
				if (this.#server === server) this.#log.error(`The server did not start: ${error}`);
			},
		);
		void server.ended.then(end => {
			this.#queue = this.#queue.then(() => this.#ended(server, end, program, project));
		});
	}

	/** Stops the server, if there is one, and waits until its process is gone. */
	async #stop(): Promise<void> {
		const server = this.#server;
		this.#server = undefined;
		this.#forget();
		await server?.stop();
	}

	/** A server has ended. When nobody wanted that, another one starts, unless it happens too often. */
	#ended(server: Server, end: End, program: Program, project: string): void {
		if (this.#server !== server || this.#isClosed) return;
		this.#server = undefined;
		this.#forget();
		this.#log.error(`The server ended by itself: ${end.how}`);
		if (end.isTooOld) {
			const own = `Bloodmoon${program.version === undefined ? "" : ` ${program.version}`}`;
			const command = installCommand(project);
			if (program.from === "setting") this.#tell(`${own}, which the setting "bloodmoon.path" names, is too old for editors. Update it.`, undefined);
			else if (program.from === "PATH") this.#tell(`${own} on the PATH is too old for editors. Install a newer one in this project with: ${command}`, undefined, command);
			else this.#tell(`${own} in this project is too old for editors. Update it with: ${command}`, undefined, command);
			return;
		}
		if (!end.wasReady) return this.#tell(`Bloodmoon's server did not start (${end.how}). Its output says more.`, "asked");
		const now = Date.now();
		this.#deaths = [...this.#deaths.filter(then => now - then < WHILE), now];
		if (this.#deaths.length < DEATHS) this.#start(program, project);
		else this.#tell(`Bloodmoon's server ended ${DEATHS} times within three minutes (${end.how}), and is not started again. Its output says more.`, "asked");
	}

	#forget(): void {
		void commands.executeCommand("setContext", "bloodmoon.isRunning", false);
		this.#version = undefined;
		this.#typeErrors.clear();
	}

	/** Shows which version runs, and whether type errors in the document at hand hide what else a build refuses there. */
	#showReady(): void {
		if (this.#version === undefined) return;
		const count = this.#typeErrors.get(window.activeTextEditor?.document.uri.toString() ?? "") ?? 0;
		if (count === 0) this.#show({ detail: this.#version, command: SHOW });
		else this.#show({ detail: `${this.#version}: a build stops at ${count === 1 ? "a type error" : `${count} type errors`} in this file`, severity: LanguageStatusSeverity.Warning, command: SHOW });
	}

	/** Says what is wrong: in the status, and once in a message. One that asks for an install is not repeated in each new window. */
	#tell(problem: string, reason: "changed" | "asked" | undefined, command?: string): void {
		this.#log.error(problem);
		this.#show({ detail: problem, severity: LanguageStatusSeverity.Error, command: RESTART });
		if (reason === undefined && this.#context.workspaceState.get("told") === problem) return;
		void this.#context.workspaceState.update("told", problem);
		const button = command === undefined ? SHOW.title : "Copy Command";
		void window.showWarningMessage(problem, button).then(chosen => {
			if (chosen === undefined) return;
			if (command === undefined) this.#log.show();
			else void env.clipboard.writeText(command);
		});
	}

	#show({ detail, command, severity = LanguageStatusSeverity.Information, isBusy = false }: { detail: string; command: Command; severity?: LanguageStatusSeverity; isBusy?: boolean }): void {
		if (this.#status === undefined) {
			this.#status = languages.createLanguageStatusItem("bloodmoon", DOCUMENTS);
			this.#status.name = "Bloodmoon";
			this.#status.text = "Bloodmoon";
			this.#context.subscriptions.push(this.#status);
		}
		Object.assign(this.#status, { detail, command, severity, busy: isBusy });
	}
}

const isOurs = (document: TextDocument): boolean => DOCUMENTS.some(({ scheme, language }) => document.uri.scheme === scheme && document.languageId === language);

/** Tells whether the file of a program is still the same one. */
function stamp({ path }: Program): string {
	const found = fs.statSync(path, { throwIfNoEntry: false });
	return `${path} ${found?.mtimeMs} ${found?.size}`;
}
