#!/usr/bin/env node
// A server that says it is Bloodmoon's: enough of the protocol to see how the extension starts, asks and stops one.
// It writes what it does to the file FAKE_LOG, a JSON object per line, and FAKE says how it behaves:
//   (nothing)  as the real one should
//   old        as Bloodmoon before it had a server
//   deaf       hears neither `shutdown`, nor `exit`, nor the end of its input, nor a polite signal
//   dumb       is alive, and never answers
//   broken     ends before it answers
// Each WRONG in a document is a type error. Its Luau has a line of the compiler's, then its own lines, and with MACRO a transformer
// changes it.
// A document with the text DIE ends it, as a fault in it would.
"use strict";
const fs = require("node:fs");
const how = process.env.FAKE ?? "";
const note = what => {
	if (process.env.FAKE_LOG) fs.appendFileSync(process.env.FAKE_LOG, `${JSON.stringify({ pid: process.pid, ...what })}\n`);
};

if (process.argv[2] !== "lsp" || how === "old") {
	process.stdout.write(`Unknown argument: ${process.argv[2]}`);
	process.exitCode = 1;
	return;
}
note({ event: "start" });
process.on("exit", code => note({ event: "end", code }));
if (how === "broken") {
	console.error("panic: nothing works");
	process.exit(101);
}
if (how === "deaf") {
	process.on("SIGTERM", () => {});
	setInterval(() => {}, 1000);
}

const send = message => {
	const text = JSON.stringify({ jsonrpc: "2.0", ...message });
	process.stdout.write(`Content-Length: ${Buffer.byteLength(text)}\r\n\r\n${text}`);
};
const FIX_ALL = "source.fixAll.bloodmoon";
const documents = new Map();
let options = {};
let luauOf;

/** `null` is a problem with a fix, and ` ;` is badly formatted. */
function look({ uri, version, text }) {
	documents.set(uri, text);
	if (text.includes("DIE")) process.exit(101);
	if (options.typeErrors) send({ method: "bloodmoon/typeErrors", params: { uri, count: text.split("WRONG").length - 1 } });
	if (uri === luauOf) tellLuau(uri, version, text);
	if (options.lint) send({ method: "textDocument/publishDiagnostics", params: { uri, version, diagnostics: found(text) } });
}
function tellLuau(uri, version, text) {
	const what = text.includes("WRONG") ? { missing: "A build stops." } : { text: `-- Compiled\n${text}`, lines: text.split("\n").map((_, i) => [i + 2, i + 1]), isChanged: text.includes("MACRO") };
	send({ method: "bloodmoon/luau", params: { uri, version, ...what } });
}
function places(text, wanted) {
	return text.split("\n").flatMap((line, i) => {
		const at = line.indexOf(wanted);
		return at < 0 ? [] : [{ start: { line: i, character: at }, end: { line: i, character: at + wanted.length } }];
	});
}
const found = text => places(text, "null").map(range => ({ range, severity: 1, source: "bloodmoon", code: "roblox-ts/no-null", message: "Don't use null" }));

/** The fix of each problem, or all in one for whoever asks for that by name. */
function actions(uri, only) {
	const problems = found(documents.get(uri));
	const edit = some => ({ changes: { [uri]: some.map(({ range }) => ({ range, newText: "undefined" })) } });
	if (only.some(kind => "quickfix".startsWith(kind))) return problems.map(problem => ({ title: "Use undefined", kind: "quickfix", diagnostics: [problem], edit: edit([problem]) }));
	return problems.length > 0 && only.some(kind => FIX_ALL.startsWith(kind)) ? [{ title: "Fix all", kind: FIX_ALL, edit: edit(problems) }] : [];
}

function answer({ id, method, params }) {
	if (how === "dumb") return;
	switch (method) {
		case "initialize":
			options = params.initializationOptions;
			return send({
				id,
				result: {
					capabilities: { textDocumentSync: { openClose: true, change: 1, save: true }, codeActionProvider: options.lint && { codeActionKinds: ["quickfix", FIX_ALL] }, documentFormattingProvider: options.format },
					serverInfo: { name: "bloodmoon", version: "0.9.0" },
				},
			});
		case "textDocument/didOpen":
			return look(params.textDocument);
		case "textDocument/didChange":
			return look({ ...params.textDocument, text: params.contentChanges[0].text });
		case "bloodmoon/showLuau":
			luauOf = params.uri;
			return documents.has(luauOf) ? tellLuau(luauOf, 1, documents.get(luauOf)) : undefined;
		case "textDocument/codeAction":
			return send({ id, result: actions(params.textDocument.uri, params.context.only ?? [""]) });
		case "textDocument/formatting":
			return send({ id, result: places(documents.get(params.textDocument.uri), " ;").map(range => ({ range, newText: ";" })) });
		case "shutdown":
			return how === "deaf" ? undefined : send({ id, result: null });
		case "exit":
			return how === "deaf" ? undefined : process.exit(0);
		default:
			if (id !== undefined && method !== undefined) send({ id, error: { code: -32601, message: `no ${method}` } });
	}
}

let read = Buffer.alloc(0);
process.stdin.on("data", part => {
	read = Buffer.concat([read, part]);
	for (;;) {
		const head = read.indexOf("\r\n\r\n");
		if (head < 0) return;
		const end = head + 4 + Number(/Content-Length: (\d+)/i.exec(read.toString("latin1", 0, head))[1]);
		if (read.length < end) return;
		const message = JSON.parse(read.toString("utf8", head + 4, end));
		read = read.subarray(end);
		note({ event: "message", method: message.method, params: message.params });
		answer(message);
	}
});
