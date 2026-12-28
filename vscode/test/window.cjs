// A window of VS Code without VS Code: as much of its interface as the extension and its client touch, and what a test
// wants to see of it. Whatever is not here is an empty class.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL, fileURLToPath } = require("node:url");

class Disposable {
	constructor(dispose) {
		this.dispose = dispose;
	}
}
class EventEmitter {
	#listeners = new Set();
	event = (listener, self, disposables) => {
		const own = event => listener.call(self, event);
		this.#listeners.add(own);
		const end = new Disposable(() => this.#listeners.delete(own));
		disposables?.push(end);
		return end;
	};
	fire(event) {
		for (const listener of [...this.#listeners]) listener(event);
	}
	dispose() {
		this.#listeners.clear();
	}
}
class CancellationTokenSource {
	#asked = new EventEmitter();
	token = { isCancellationRequested: false, onCancellationRequested: this.#asked.event };
	cancel() {
		this.token.isCancellationRequested = true;
		this.#asked.fire();
	}
	dispose() {}
}
class Uri {
	constructor(text) {
		this.text = text;
		this.scheme = text.slice(0, text.indexOf(":"));
		this.fsPath = this.scheme === "file" ? fileURLToPath(text) : text;
		this.path = this.fsPath;
	}
	static file = file => new Uri(pathToFileURL(file).href);
	static parse = text => new Uri(text);
	with = ({ scheme, path }) => new Uri(`${scheme}:${path}`);
	toString() {
		return this.text;
	}
}
class Position {
	constructor(line, character) {
		Object.assign(this, { line, character });
	}
}
class Range {
	constructor(...at) {
		[this.start, this.end] = at.length === 4 ? [new Position(at[0], at[1]), new Position(at[2], at[3])] : at;
	}
}
class Diagnostic {
	constructor(range, message, severity) {
		Object.assign(this, { range, message, severity });
	}
}
class CodeLens {
	constructor(range, command) {
		Object.assign(this, { range, command });
	}
}
class TabInputText {
	constructor(uri) {
		this.uri = uri;
	}
}
class CodeActionKind {
	constructor(value) {
		this.value = value;
	}
	append(part) {
		return new CodeActionKind(this.value ? `${this.value}.${part}` : part);
	}
	static Empty = new CodeActionKind("");
	static QuickFix = new CodeActionKind("quickfix");
}

const CLASSES = `CallHierarchyItem CancellationError CodeAction CompletionItem DocumentLink InlayHint SymbolInformation
	TypeHierarchyItem TabInputTextDiff TabInputCustom TabInputNotebook RelativePattern TextEdit WorkspaceEdit`;

/** A window with these folders and settings. `seen` says what the user would see, `act` does what they do. */
exports.open = ({ folders = [], settings = {} }) => {
	const events = {};
	const on = name => (events[name] = new EventEmitter()).event;
	const seen = { messages: [], log: [], status: undefined, clipboard: "", diagnostics: new Map(), context: {}, watched: [], formatters: 0, channels: 0 };
	const kept = new Map();
	const commands = new Map();
	const watchers = [];
	const nothing = new Disposable(() => {});
	const say = text => {
		seen.messages.push(text);
		return Promise.resolve(seen.choose);
	};
	const log = level => text => seen.log.push(`[${level}] ${text}`);
	/** The documents that have no file. */
	const virtual = new Map();
	const editorOf = (document, viewColumn) => {
		const editor = { document, viewColumn, selection: { active: new Position(0, 0) }, marked: [] };
		editor.setDecorations = (_type, ranges) => void (editor.marked = ranges.map(({ start, end }) => [start.line + 1, end.line + 1]));
		editor.revealRange = ({ start }) => void (editor.revealed = start.line + 1);
		return editor;
	};
	const vscode = {
		version: "1.91.0",
		Disposable,
		EventEmitter,
		CancellationTokenSource,
		Uri,
		Position,
		Range,
		Diagnostic,
		CodeActionKind,
		CodeLens,
		TabInputText,
		ThemeColor: class {},
		ViewColumn: { Beside: -2, One: 1, Two: 2 },
		TextEditorRevealType: { InCenterIfOutsideViewport: 2 },
		TextEditorSelectionChangeKind: { Keyboard: 1, Mouse: 2, Command: 3 },
		...Object.fromEntries(CLASSES.split(/\s+/).map(name => [name, { [name]: class {} }[name]])),
		LogLevel: { Off: 0, Trace: 1, Debug: 2, Info: 3, Warning: 4, Error: 5 },
		DiagnosticSeverity: { Error: 0, Warning: 1, Information: 2, Hint: 3 },
		LanguageStatusSeverity: { Information: 0, Warning: 1, Error: 2 },
		env: { appName: "Test", language: "en", clipboard: { writeText: async text => void (seen.clipboard = text) } },
		commands: {
			registerCommand: (name, run) => {
				commands.set(name, run);
				return nothing;
			},
			executeCommand: async (name, ...rest) => {
				if (name === "setContext") seen.context[rest[0]] = rest[1];
			},
		},
		window: {
			activeTextEditor: undefined,
			visibleTextEditors: [],
			tabGroups: { all: [], onDidChangeTabs: on("tabs"), close: async () => true },
			createTextEditorDecorationType: () => nothing,
			showTextDocument: async (document, { viewColumn }) => {
				const editor = editorOf(document, viewColumn === -2 ? 2 : viewColumn);
				const { visibleTextEditors: visible, tabGroups } = vscode.window;
				vscode.window.visibleTextEditors = [...visible.filter(other => other.viewColumn !== editor.viewColumn), editor];
				// What is shown there is a preview, so it takes the place of the one before.
				const closed = tabGroups.all.flatMap(({ tabs }) => tabs);
				tabGroups.all = [{ tabs: [{ input: new TabInputText(document.uri) }] }];
				events.tabs.fire({ closed, opened: tabGroups.all[0].tabs, changed: [] });
				return editor;
			},
			onDidChangeTextEditorSelection: on("selection"),
			onDidChangeActiveTextEditor: on("editor"),
			onDidChangeVisibleTextEditors: on("editors"),
			onDidChangeWindowState: on("state"),
			showErrorMessage: say,
			showWarningMessage: say,
			showInformationMessage: say,
			createOutputChannel: () => {
				seen.channels++;
				return {
					logLevel: 3,
					onDidChangeLogLevel: on("level"),
					trace: () => {},
					debug: () => {},
					info: log("info"),
					warn: log("warn"),
					error: log("error"),
					append: log("info"),
					appendLine: log("info"),
					show: () => {
						seen.isLogShown = true;
					},
					dispose: () => {},
				};
			},
		},
		languages: {
			setTextDocumentLanguage: async (document, languageId) => Object.assign(document, { languageId }),
			registerCodeLensProvider: (_selector, provider) => {
				seen.notes = () => provider.provideCodeLenses().map(({ command }) => command.title);
				return nothing;
			},
			match: (selector, document) => (selector.some(({ language, scheme }) => language === document.languageId && scheme === document.uri.scheme) ? 10 : 0),
			createLanguageStatusItem: () => {
				seen.status = { dispose: () => void (seen.status = undefined) };
				return seen.status;
			},
			createDiagnosticCollection: () => ({
				set: (uri, found) => seen.diagnostics.set(uri.fsPath, found),
				delete: uri => seen.diagnostics.delete(uri.fsPath),
				clear: () => seen.diagnostics.clear(),
				dispose: () => seen.diagnostics.clear(),
			}),
			registerCodeActionsProvider: () => nothing,
			registerDocumentFormattingEditProvider: () => {
				seen.formatters++;
				return new Disposable(() => seen.formatters--);
			},
		},
		workspace: {
			workspaceFolders: folders.map((folder, index) => ({ uri: Uri.file(folder), name: path.basename(folder), index })),
			textDocuments: [],
			registerTextDocumentContentProvider: (_scheme, provider) => {
				provider.onDidChange(uri => {
					const document = virtual.get(uri.toString());
					if (document === undefined) return;
					document.text = provider.provideTextDocumentContent(uri);
					events.change.fire({ document, contentChanges: [] });
				});
				virtual.read = uri => provider.provideTextDocumentContent(uri);
				return nothing;
			},
			openTextDocument: async uri => {
				const known = virtual.get(uri.toString());
				if (known !== undefined) return known;
				const document = {
					uri,
					languageId: "plaintext",
					text: virtual.read(uri),
					getText: () => document.text,
					get lineCount() {
						return document.text.split("\n").length;
					},
				};
				virtual.set(uri.toString(), document);
				return document;
			},
			notebookDocuments: [],
			getConfiguration: section => ({ get: (name, otherwise) => settings[section === undefined ? name : `${section}.${name}`] ?? otherwise }),
			createFileSystemWatcher: pattern => {
				const watcher = { change: new EventEmitter(), create: new EventEmitter(), delete: new EventEmitter() };
				watchers.push(watcher);
				seen.watched.push(pattern);
				return { onDidChange: watcher.change.event, onDidCreate: watcher.create.event, onDidDelete: watcher.delete.event, dispose: () => {} };
			},
			onDidChangeConfiguration: on("configuration"),
			onDidChangeWorkspaceFolders: on("folders"),
			onDidOpenTextDocument: on("open"),
			onDidCloseTextDocument: on("close"),
			onDidChangeTextDocument: on("change"),
			onDidSaveTextDocument: on("save"),
			onWillSaveTextDocument: on("saving"),
			onDidCreateFiles: on("created"),
			onDidRenameFiles: on("renamed"),
			onDidDeleteFiles: on("deleted"),
			onWillCreateFiles: on("creating"),
			onWillRenameFiles: on("renaming"),
			onWillDeleteFiles: on("deleting"),
		},
	};
	const act = {
		open: (file, languageId = "typescript") => {
			let text = fs.readFileSync(file, "utf8");
			const document = { uri: Uri.file(file), languageId, version: 1, getText: () => text, isClosed: false };
			vscode.workspace.textDocuments.push(document);
			events.open.fire(document);
			vscode.window.activeTextEditor = editorOf(document, 1);
			vscode.window.visibleTextEditors = [...vscode.window.visibleTextEditors.filter(({ viewColumn }) => viewColumn !== 1), vscode.window.activeTextEditor];
			events.editor.fire(vscode.window.activeTextEditor);
			return {
				type: now => {
					text = now;
					document.version++;
					events.change.fire({ document, contentChanges: [{ text: now }] });
				},
			};
		},
		set: (name, value) => {
			settings[name] = value;
			events.configuration.fire({ affectsConfiguration: section => name === section || name.startsWith(`${section}.`) });
		},
		focus: () => events.state.fire({ focused: true }),
		run: name => commands.get(name)(),
		/** Puts the cursor on a line of what is in a column. */
		click: (column, line) => {
			const textEditor = vscode.window.visibleTextEditors.find(({ viewColumn }) => viewColumn === column);
			textEditor.selection = { active: new Position(line - 1, 0) };
			events.selection.fire({ textEditor, selections: [textEditor.selection], kind: 2 });
		},
		/** Goes to a line of what is in a column, as the command does: VS Code does not say how the cursor moved. */
		goTo: (column, line) => {
			const textEditor = vscode.window.visibleTextEditors.find(({ viewColumn }) => viewColumn === column);
			vscode.window.activeTextEditor = textEditor;
			textEditor.selection = { active: new Position(line - 1, 0) };
			events.selection.fire({ textEditor, selections: [textEditor.selection], kind: undefined });
		},
		/** Closes what is in the second column. */
		closeBeside: () => {
			vscode.window.visibleTextEditors = vscode.window.visibleTextEditors.filter(({ viewColumn }) => viewColumn !== 2);
			const closed = vscode.window.tabGroups.all.flatMap(({ tabs }) => tabs);
			vscode.window.tabGroups.all = [];
			events.tabs.fire({ closed, opened: [], changed: [] });
		},
		touch: file => watchers[0].change.fire(Uri.file(file)),
		create: file => watchers.at(-1).create.fire(Uri.file(file)),
		remove: file => watchers.at(-1).delete.fire(Uri.file(file)),
	};
	const context = {
		subscriptions: [],
		workspaceState: { get: key => kept.get(key), update: async (key, value) => void kept.set(key, value) },
	};
	return { vscode, seen, act, context };
};
