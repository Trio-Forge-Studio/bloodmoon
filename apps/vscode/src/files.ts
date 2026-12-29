// The changes on the disk that the server hears of, inside the folders of the window.
import * as fs from "node:fs";
import * as path from "node:path";
import { type Disposable, EventEmitter, type FileSystemWatcher, type Uri, workspace } from "vscode";

const FILES = ["**/*.{ts,tsx,json}", "**/.prettierrc*", "**/.prettierignore", "**/.gitignore", "**/.editorconfig", "**/package.yaml"];

/**
 * Watches those files, and all folders: of a folder that comes, goes or gets another name, VS Code often tells as a whole,
 * and says nothing of the files in it. What was deleted cannot be asked whether it was a folder, so everything deleted counts.
 */
export function watch(): FileSystemWatcher[] {
	const files = FILES.map(files => workspace.createFileSystemWatcher(files, false, false, true));
	const all = workspace.createFileSystemWatcher("**", false, true, false);
	const created = new EventEmitter<Uri>();
	const deleted = new EventEmitter<Uri>();
	const ends: Disposable[] = [
		all,
		created,
		deleted,
		all.onDidCreate(uri => {
			if (!isGits(uri) && fs.statSync(uri.fsPath, { throwIfNoEntry: false })?.isDirectory()) created.fire(uri);
		}),
		all.onDidDelete(uri => {
			if (!isGits(uri)) deleted.fire(uri);
		}),
	];
	const folders: FileSystemWatcher = {
		ignoreCreateEvents: false,
		ignoreChangeEvents: true,
		ignoreDeleteEvents: false,
		onDidCreate: created.event,
		onDidChange: all.onDidChange,
		onDidDelete: deleted.event,
		dispose: () => ends.forEach(end => end.dispose()),
	};
	return [...files, folders];
}

/** Git makes and deletes files of its own with every command. */
const isGits = ({ fsPath }: Uri): boolean => fsPath.split(path.sep).includes(".git");
