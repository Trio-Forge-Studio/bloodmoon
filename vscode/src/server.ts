// One process of `bloodmoon lsp` with its client. It lives once: another start is another Server.
import { type ChildProcessWithoutNullStreams, spawn } from "node:child_process";
import { PassThrough, type Readable } from "node:stream";
import { createInterface } from "node:readline";
import { setTimeout as pause } from "node:timers/promises";
import { type FileSystemWatcher, LogLevel, type LogOutputChannel } from "vscode";
import { CloseAction, ErrorAction, LanguageClient } from "vscode-languageclient/node";
import type { Luau } from "./luau.ts";

/** How long a server has to end by itself, in milliseconds. */
const GRACE = 2000;
/** The documents the server hears of. */
export const DOCUMENTS = ["typescript", "typescriptreact"].map(language => ({ scheme: "file", language }));

export interface Options {
	program: string;
	/** Where the process runs. */
	folder: string;
	lint: boolean;
	format: boolean;
	trace: boolean;
	log: LogOutputChannel;
	watchers: FileSystemWatcher[];
	/** Hears how many type errors a build would stop at in a document, whenever that changes. */
	onTypeErrors: (uri: string, count: number) => void;
	/** Hears of the Luau that `showLuau` asked for, after each change. */
	onLuau: (luau: Luau) => void;
}

/** How a server ended. */
export interface End {
	/** Whether it had answered before. */
	wasReady: boolean;
	/** Whether it is a Bloodmoon from before there was a server. */
	isTooOld: boolean;
	/** The code or the signal it ended with, or why it did not start. */
	how: string;
}

/** The client of the package shows a message for each thing that goes wrong. Here they only go to the output. */
class Client extends LanguageClient {
	override error(message: string, data?: unknown): void {
		super.error(message, data, false);
	}
}

export class Server {
	/** The version the server says it has, once it has answered. Fails when it ends before. */
	readonly ready: Promise<string | undefined>;
	/** Comes when the process is gone. */
	readonly ended: Promise<End>;
	readonly #process: ChildProcessWithoutNullStreams;
	readonly #client: Client;
	#stopping: Promise<void> | undefined;

	constructor({ program, folder, lint, format, trace, log, watchers, onTypeErrors, onLuau }: Options) {
		const child = spawn(program, ["lsp"], { cwd: folder, windowsHide: true });
		this.#process = child;
		let wasReady = false;
		// A program that is no server says so in words, on either stream.
		let said = "";
		const listen = (stream: Readable): void => {
			stream.on("data", (part: Buffer) => {
				if (!wasReady && said.length < 2000) said += part.toString("utf8");
			});
		};
		listen(child.stdout);
		listen(child.stderr);
		// Writing to a process that has ended fails here. That it has ended is heard elsewhere.
		child.stdin.on("error", () => {});
		createInterface({ input: child.stderr }).on("line", line => log.info(line));

		const how = new Promise<string>(done => {
			child.once("exit", (code, signal) => done(signal ?? `code ${code}`));
			child.on("error", error => {
				if (child.pid === undefined) done(error.message);
				else log.error(error);
			});
		});
		const closed = new Promise(done => child.once("close", done));
		this.ended = how.then(async how => {
			// What it said last can come after its end. Whoever has inherited its streams may keep them open for longer.
			await Promise.race([closed, pause(500)]);
			return { wasReady, how, isTooOld: !wasReady && /^(?:Unknown argument: lsp\b|usage:)|cannot read lsp\b/m.test(said) };
		});

		this.#client = new Client(
			"bloodmoon",
			"Bloodmoon",
			async () => ({ reader: child.stdout.pipe(new PassThrough()), writer: child.stdin }),
			{
				documentSelector: DOCUMENTS,
				synchronize: { fileEvents: watchers },
				initializationOptions: { lint, format, typeErrors: true },
				outputChannel: log,
				...(trace && { traceOutputChannel: loud(log) }),
				initializationFailedHandler: () => false,
				errorHandler: {
					error: (_error, _message, count) => ({ action: (count ?? 0) <= 3 ? ErrorAction.Continue : ErrorAction.Shutdown, handled: true }),
					// Whether there is another start is not for the client to say: the old process has to be gone first.
					closed: () => ({ action: CloseAction.DoNotRestart, handled: true, message: "The connection to the server is closed." }),
				},
			},
		);
		this.#client.onNotification("bloodmoon/typeErrors", ({ uri, count }: { uri: string; count: number }) => onTypeErrors(uri, count));
		this.#client.onNotification("bloodmoon/luau", onLuau);
		// Also a client that closes by itself has to leave no process behind.
		this.#client.onDidChangeState(() => {
			if (wasReady && !this.#client.isRunning()) void this.stop();
		});
		this.ready = this.#client.start().then(
			() => {
				wasReady = true;
				return this.#client.initializeResult?.serverInfo?.version;
			},
			(error: unknown) => {
				void this.stop();
				throw error;
			},
		);
		// Whoever wants to know asks again.
		this.ready.catch(() => {});
	}

	/** Has the Luau of the document `uri` told from now on, or of none. */
	showLuau(uri: string | undefined): void {
		// A server that ends meanwhile is asked by the next one's start.
		void this.#client.sendNotification("bloodmoon/showLuau", { uri }).catch(() => {});
	}

	/** Ends the process, by force when it takes too long, and waits until it is gone. */
	stop(): Promise<void> {
		// Not at once: the client tells of its new state before `#stopping` is set, and that comes here again.
		this.#stopping ??= Promise.resolve().then(() => this.#stop());
		return this.#stopping;
	}

	async #stop(): Promise<void> {
		const child = this.#process;
		// The launcher of the npm package passes the first signal on to its program, but not the second.
		const timers = [setTimeout(() => child.kill(), GRACE), setTimeout(() => child.kill("SIGKILL"), GRACE + 500)];
		// It fails when the server does not answer, or has never answered.
		await this.#client.stop(GRACE).catch(() => {});
		child.stdin.end();
		await this.ended;
		timers.forEach(clearTimeout);
	}
}

/** `log`, but it shows traces whatever its level is: the setting `bloodmoon.trace.server` decides. */
function loud(log: LogOutputChannel): LogOutputChannel {
	return Object.create(log, {
		logLevel: { value: LogLevel.Trace },
		trace: { value: (message: string) => log.info(message) },
	}) as LogOutputChannel;
}
