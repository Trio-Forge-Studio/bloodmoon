// Loads the extension as it ships, in a window of `window.cjs`.
import { createRequire, registerHooks } from "node:module";
import * as path from "node:path";
import { pathToFileURL } from "node:url";

const load = createRequire(import.meta.url);
const BUNDLE = path.join(import.meta.dirname, "../dist/extension.js");
const CURRENT = path.join(import.meta.dirname, "current.cjs");

interface Status {
	detail: string;
	busy: boolean;
	severity: number;
}

/** An editor, as far as the tests look at it. Lines count from 1. */
export interface Editor {
	document: { uri: { toString(): string }; languageId: string; getText(): string };
	viewColumn: number;
	/** The first and last lines that are marked. */
	marked: [number, number][];
	/** The line that was brought into sight last. */
	revealed?: number;
}

export interface Window {
	vscode: { window: { visibleTextEditors: Editor[] } };
	seen: {
		messages: string[];
		log: string[];
		status: Status | undefined;
		clipboard: string;
		/** What a user would click in each message. */
		choose?: string;
		isLogShown?: boolean;
		diagnostics: Map<string, { message: string; source?: string }[]>;
		watched: string[];
		formatters: number;
		/** What `setContext` was called with. */
		context: Record<string, unknown>;
		/** The lines of code lens above the Luau. */
		notes(): string[];
	};
	act: {
		open(file: string, languageId?: string): { type(text: string): void };
		set(name: string, value: unknown): void;
		focus(): void;
		run(command: string): Promise<void>;
		/** What VS Code tells of the disk: of a file it watches, and of anything. */
		touch(file: string): void;
		create(file: string): void;
		remove(file: string): void;
		click(column: number, line: number): void;
		goTo(column: number, line: number): void;
		closeBeside(): void;
	};
	context: { workspaceState: object };
}

interface Extension {
	activate(context: Window["context"]): void;
	deactivate(): Promise<void> | undefined;
}

registerHooks({
	resolve: (name, context, next) => (name === "vscode" ? { url: pathToFileURL(CURRENT).href, format: "commonjs", shortCircuit: true } : next(name, context)),
});

/** A new window, and the extension in it, not active yet. */
export function openWindow(what: { folders?: string[]; settings?: Record<string, unknown> }): Window & { extension: Extension } {
	const window = (load("./window.cjs") as { open(what: object): Window }).open(what);
	delete load.cache[BUNDLE];
	delete load.cache[CURRENT];
	(globalThis as { currentWindow?: object }).currentWindow = window.vscode;
	return { ...window, extension: load(BUNDLE) as Extension };
}
