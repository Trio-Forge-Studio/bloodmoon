// The Luau beside the TypeScript. There is one such view in a window: it shows the document that was last at hand, and marks
// the lines that belong to the cursor, on either side.
import {
	CodeLens, type Disposable, EventEmitter, languages, Range, type Tab, TabInputText, type TextDocument, type TextEditor, TextEditorRevealType,
	TextEditorSelectionChangeKind, ThemeColor, type Uri, ViewColumn, window, workspace,
} from "vscode";
import { type Lines, luauOf, sourceOf } from "./lines.ts";

const SCHEME = "bloodmoon-luau";

/** What the server says of a document: its Luau, or why there is none. */
export type Luau = { uri: string } & ({ text: string; lines: Lines; isChanged: boolean } | { missing: string });

export class LuauView implements Disposable {
	readonly #ask: (uri: string | undefined) => void;
	readonly #isOurs: (document: TextDocument) => boolean;
	/** The document whose Luau shows. */
	#source: Uri | undefined;
	#text = "";
	#lines: Lines = [];
	/** What to know of the Luau that shows. */
	#note: string | undefined;
	readonly #changed = new EventEmitter<Uri>();
	readonly #noted = new EventEmitter<void>();
	readonly #mark = window.createTextEditorDecorationType({
		isWholeLine: true,
		backgroundColor: new ThemeColor("editor.wordHighlightStrongBackground"),
		overviewRulerColor: new ThemeColor("editorOverviewRuler.wordHighlightStrongForeground"),
	});
	readonly #disposables: Disposable[];

	/** `ask` has the server tell the Luau of a document, now and after each change, or of none. */
	constructor(ask: (uri: string | undefined) => void, isOurs: (document: TextDocument) => boolean) {
		this.#ask = ask;
		this.#isOurs = isOurs;
		this.#disposables = [
			this.#changed,
			this.#noted,
			this.#mark,
			workspace.registerTextDocumentContentProvider(SCHEME, { onDidChange: this.#changed.event, provideTextDocumentContent: () => this.#text }),
			languages.registerCodeLensProvider({ scheme: SCHEME }, {
				onDidChangeCodeLenses: this.#noted.event,
				provideCodeLenses: () => (this.#note === undefined ? [] : [new CodeLens(new Range(0, 0, 0, 0), { title: this.#note, command: "" })]),
			}),
			workspace.onDidChangeTextDocument(({ document }) => {
				if (document === this.#luau()?.document) this.#follow(this.#editor(), false);
			}),
			window.onDidChangeActiveTextEditor(editor => {
				if (editor !== undefined && this.#isOurs(editor.document) && this.#luau() !== undefined) void this.#show(editor);
			}),
			window.onDidChangeTextEditorSelection(({ textEditor, kind }) => {
				if (textEditor.document.uri.toString() === this.#source?.toString()) this.#follow(textEditor, true);
				// A new text moves the cursor there by itself, which is no question. That comes from an edit, with the TypeScript at hand.
				// VS Code does not say how a cursor moved that Go to Line has moved.
				else if (textEditor === this.#luau() && (textEditor === window.activeTextEditor || kind === TextEditorSelectionChangeKind.Mouse)) this.#lead(textEditor);
			}),
			window.tabGroups.onDidChangeTabs(({ closed }) => {
				if (this.#source !== undefined && closed.some(tab => this.#isCurrent(tab)) && !this.#tabs().some(tab => this.#isCurrent(tab))) this.#stop();
			}),
		];
	}

	dispose(): void {
		this.#disposables.forEach(one => one.dispose());
	}

	/** Shows the Luau of the document at hand. */
	async open(): Promise<void> {
		const editor = window.activeTextEditor;
		if (editor === undefined || !this.#isOurs(editor.document)) return void window.showInformationMessage("Open a TypeScript file to see its Luau.");
		await this.#show(editor);
	}

	/** Asks a new server for what shows. */
	again(): void {
		if (this.#source !== undefined) this.#ask(this.#source.toString());
	}

	/** Takes in what the server says. */
	hear(luau: Luau): void {
		if (luau.uri !== this.#source?.toString()) return;
		if ("missing" in luau) {
			// The Luau from before is still of use while somebody types.
			this.#note = this.#text === "" ? luau.missing : `${luau.missing} This is the Luau from before.`;
		} else {
			this.#note = luau.isChanged ? "A transformer, such as Flamework, changes this file in a build. That does not show here." : undefined;
			this.#text = luau.text;
			this.#lines = luau.lines;
			this.#changed.fire(addressOf(this.#source));
		}
		this.#noted.fire();
	}

	async #show(source: TextEditor): Promise<void> {
		const uri = source.document.uri;
		const column = this.#luau()?.viewColumn ?? ViewColumn.Beside;
		if (this.#source?.toString() !== uri.toString()) {
			this.#source = uri;
			this.#text = "";
			this.#lines = [];
			this.#note = undefined;
			// VS Code may still have the text from another time.
			this.#changed.fire(addressOf(uri));
			this.#ask(uri.toString());
		} else if (this.#luau() !== undefined) return;
		const document = await workspace.openTextDocument(addressOf(uri));
		// Without an extension for Luau. VS Code itself knows Lua.
		if (document.languageId === "plaintext") await languages.setTextDocumentLanguage(document, "lua");
		if (this.#source?.toString() !== uri.toString()) return;
		// VS Code hears of no change of a document that it is still opening, and the Luau may have come just then.
		if (document.getText() !== this.#text) this.#changed.fire(addressOf(uri));
		await window.showTextDocument(document, { viewColumn: column, preserveFocus: true, preview: true });
		await window.tabGroups.close(this.#tabs().filter(tab => !this.#isCurrent(tab)), true);
		this.#follow(source, true);
	}

	#stop(): void {
		this.#source = undefined;
		this.#ask(undefined);
	}

	/** Marks the Luau of where the cursor is in `source`. */
	#follow(source: TextEditor | undefined, reveals: boolean): void {
		const luau = this.#luau();
		if (luau === undefined || source === undefined) return;
		const found = luauOf(this.#lines, source.selection.active.line + 1, luau.document.lineCount - 1).map(([first, last]) => new Range(first - 1, 0, last - 1, 0));
		luau.setDecorations(this.#mark, found);
		source.setDecorations(this.#mark, []);
		if (reveals && found[0] !== undefined) luau.revealRange(found[0], TextEditorRevealType.InCenterIfOutsideViewport);
	}

	/** Marks the line of TypeScript that the cursor in the Luau comes from. */
	#lead(luau: TextEditor): void {
		const source = this.#editor();
		const line = sourceOf(this.#lines, luau.selection.active.line + 1);
		if (source === undefined || line === undefined) return;
		const range = new Range(line - 1, 0, line - 1, 0);
		source.setDecorations(this.#mark, [range]);
		luau.setDecorations(this.#mark, []);
		source.revealRange(range, TextEditorRevealType.InCenterIfOutsideViewport);
	}

	/** The editor with the Luau, if it can be seen. */
	#luau(): TextEditor | undefined {
		const address = this.#source === undefined ? undefined : addressOf(this.#source).toString();
		return window.visibleTextEditors.find(({ document }) => document.uri.toString() === address);
	}

	/** The editor with the TypeScript, if it can be seen. */
	#editor(): TextEditor | undefined {
		return window.visibleTextEditors.find(({ document }) => document.uri.toString() === this.#source?.toString());
	}

	/** The tabs with Luau, also from another document. */
	#tabs(): Tab[] {
		return window.tabGroups.all.flatMap(({ tabs }) => tabs).filter(({ input }) => input instanceof TabInputText && input.uri.scheme === SCHEME);
	}

	#isCurrent({ input }: Tab): boolean {
		return this.#source !== undefined && input instanceof TabInputText && input.uri.toString() === addressOf(this.#source).toString();
	}
}

/** Where the Luau of the document `source` is, for VS Code: under its own name, as the tab shows that. */
const addressOf = (source: Uri): Uri => source.with({ scheme: SCHEME, path: source.path.replace(/\.tsx?$/, ".luau") });
