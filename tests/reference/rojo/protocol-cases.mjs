// The projects that `protocol.mjs` has both programs serve, what it asks of them, and what it changes.
import fs from "node:fs";
import path from "node:path";

const at = (s, name) => path.join(s.home, name);
const write = files => s => s.write(files);
const remove = name => s => fs.rmSync(at(s, name), { recursive: true });
const move = (from, to) => s => fs.renameSync(at(s, from), at(s, to));
const project = (tree, more = {}) => ({ name: "game", tree, ...more });
const folder = { $className: "Folder" };

const v3 = [1, 2.1, -3.7];
const cframe = { position: v3, orientation: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] };
/** One of every kind, as a project file says it in full. */
const VALUES = {
	Attributes: { q: { Float64: 2 }, r: { BinaryString: "/w==" }, s: { BrickColor: 1 }, t: { EnumItem: { type: "Material", value: 256 } } },
	Axes: ["X", "Z"],
	BinaryString: "AAH/gA==",
	Bool: true,
	BrickColor: 21,
	CFrame: cframe,
	Color3: [0.1, 0.2, 1],
	Color3uint8: [1, 2, 255],
	ColorSequence: { keypoints: [{ time: 0, color: [0, 0, 0] }, { time: 1, color: [1, 0.3, 1] }] },
	Content: { Uri: "rbxassetid://1" },
	ContentId: "rbxassetid://2",
	Enum: 3,
	EnumItem: { type: "Material", value: 256 },
	Faces: ["Top", "Left", "Back"],
	Float32: 0.1,
	Float64: 0.1,
	Font: { family: "rbxasset://fonts/a.json", weight: "Bold", style: "Italic", cachedFaceId: "zz" },
	Int32: -70000,
	Int64: -9007199254740,
	NetAssetRef: "AAEC",
	NumberRange: [1, 2.5],
	NumberSequence: { keypoints: [{ time: 0, value: 1, envelope: 0 }, { time: 1, value: 0.1, envelope: 0.5 }] },
	OptionalCFrame: cframe,
	PhysicalProperties: { density: 1, friction: 0.5, elasticity: 0.2, frictionWeight: 1, elasticityWeight: 2, acousticAbsorption: 0.7 },
	Ray: { origin: v3, direction: [0, 1, 0] },
	Rect: [[0, 1], [2.5, 3]],
	Region3: [v3, v3],
	Region3int16: [[1, 2, 3], [4, 5, -6]],
	SecurityCapabilities: 5,
	SharedString: "AAEC",
	String: "é\u0000x",
	Tags: ["a", "b"],
	UDim: [0.1, 5],
	UDim2: [[0.1, 5], [1, -6]],
	UniqueId: "0123456789abcdef0011223344556677",
	Vector2: [0.1, 2],
	Vector2int16: [1, -300],
	Vector3: v3,
	Vector3int16: [1, -2, 300],
};
const ODD = {
	noFrame: { OptionalCFrame: null },
	physics: { PhysicalProperties: "Default" },
	noContent: { Content: "None" },
	whole: { Float32: 3 },
	wholeDouble: { Float64: 3 },
	small: { Int64: 5 },
	minus: { Int64: -1 },
	byte: { Int32: 200 },
	short: { Int32: -200 },
	endless: { Float32: 1e39 },
	long: { String: "x".repeat(40) },
	longer: { String: "x".repeat(300) },
	big: { SecurityCapabilities: 9007199254740991 },
	plainFont: { Font: { family: "a", weight: "Regular", style: "Normal", cachedFaceId: null } },
};
const valued = Object.fromEntries([...Object.entries(VALUES).map(([k, v]) => [k, { [k]: v }]), ...Object.entries(ODD)].map(([k, v]) => [k, { $className: "Folder", $properties: { Some: v } }]));

const hosts = list => list.map(Host => ({ at: "/api/rojo", headers: { Host } }));
const origins = list => list.map(Origin => ({ at: "/api/rojo", headers: { Origin } }));
const socket = headers => ({ at: "/api/socket/0", headers: { Connection: "Upgrade", Upgrade: "websocket", "Sec-WebSocket-Version": 13, "Sec-WebSocket-Key": "dGhlIHNhbXBsZSBub25jZQ==", ...headers } });
const other = "a55ee720-d3b6-4725-82de-c5d91f5bb6a0";
const nobody = "f".repeat(32);

const linked = {
	"default.project.json": project({
		$className: "Folder",
		A: { $className: "Part", $id: "a" },
		B: { $className: "Part", $id: "b" },
		O: { $className: "ObjectValue", $attributes: { Rojo_Target_Value: "w" } },
		W: { $className: "Weld", $id: "w", $attributes: { Rojo_Target_Part0: "a", Rojo_Target_Part1: "b" } },
		src: { $path: "src" },
	}),
	"src/m.model.json": { className: "Model", id: "m", attributes: { Rojo_Target_PrimaryPart: "a" }, children: [{ name: "V", className: "ObjectValue", attributes: { Rojo_Target_Value: "m" } }, { name: "L", className: "ObjectValue", attributes: { Rojo_Target_Value: "later" } }] },
};

export const CASES = [
	{ name: "values", files: { "default.project.json": project({ ...folder, ...valued }) } },
	{
		name: "about",
		files: { "default.project.json": project({ $className: "DataModel", Lighting: { $properties: { Brightness: { Float32: 3 } } } }, { servePlaceIds: [1, 2 ** 40], blockedPlaceIds: [7], gameId: 5, placeId: 6 }) },
	},
	{
		name: "requests",
		files: { "default.project.json": project({ ...folder, s: { $path: "s" }, P: { $className: "Part", $properties: { Anchored: { Bool: true } } } }), "s/a.luau": "return 1" },
		asks: [
			...["zzz", "", nobody, "<game.P>", "<game.P>,<game.s.a>", "<game.P>,", "<game.s>,<game>", "0<game.P>"].map(ids => `/api/read/${ids}`),
			...["/", "/show-instances", "/nope", "/api", "/api/", "/api/nope", "/api/rojo/", "/api/rojo?x=1", "/api/r%6fjo", "//api/rojo", "/api/write", "/api/subscribe/0"],
			...["/api/rojo", "/nope", "/api/socket/0", `/api/open/${nobody}`, "/api/open/zz"].map(at => ({ method: "POST", at })),
			{ method: "POST", at: "/api/open/<game.P>", better: "ours opens nothing, and says 403" },
			{ method: "HEAD", at: "/api/rojo" },
			...["serialize", "ref-patch", "write"].flatMap(name => [5, {}, { sessionId: "x" }, { sessionId: "SESSION" }].map(body => ({ method: "POST", at: `/api/${name}`, body }))),
			...["serialize", "ref-patch"].flatMap(name => [["SESSION", []], [other, []], ["SESSION", [nobody]], ["SESSION", ["q"]], ["SESSION", ["<game.P>", "<game.s.a>", "<game.P>"]]].map(([sessionId, ids]) => ({ method: "POST", at: `/api/${name}`, body: { sessionId, ids } }))),
			{ method: "POST", at: "/api/write", body: { sessionId: other, removed: [], added: {}, updated: [] } },
			"/api/socket/0",
			"/api/socket/x",
			socket({}),
			{ ...socket({}), at: "/api/socket/x" },
			{ ...socket({}), at: "/api/socket/-1" },
			{ ...socket({}), at: "/api/socket/4294967296" },
			{ ...socket({}), at: "/api/rojo", headers: { ...socket({}).headers, Connection: "Upgrade, close" } },
			socket({ Upgrade: "WebSocket", Connection: "keep-alive, upgrade" }),
			socket({ "Sec-WebSocket-Version": 8 }),
			socket({ "Sec-WebSocket-Key": undefined }),
			socket({ Connection: "close" }),
		],
	},
	{
		name: "hosts",
		files: { "default.project.json": project(folder) },
		asks: [
			...hosts(["localhost:PORT", "127.0.0.1:PORT", "127.0.0.2:PORT", "[::1]:PORT", "::1", "localhost", "LOCALHOST:PORT", "localhost.:PORT", "localhost:1", "localhost:", "localhost:0PORT", "evil.com:PORT", "a@localhost:PORT", "[::ffff:127.0.0.1]:PORT", "[::1%25lo]:PORT", "[::1%lo]:PORT", "[::1", "", "0x7f.1:PORT", "127.1:PORT", undefined]),
			...origins(["null", "http://localhost:PORT", "https://localhost:PORT", "http://localhost", "https://localhost:443", "http://evil.com:PORT", "http://127.0.0.1:PORT/x", "localhost:PORT", "file://", "http://a@localhost:PORT", "", "ftp://localhost:PORT", "HTTP://LOCALHOST:PORT", "http://[::1]:PORT", "http://localhost:PORT, http://evil.com"]),
			{ at: "/", headers: { Host: "evil.com" } },
		],
	},
	{
		name: "allowed",
		files: { "default.project.json": project(folder, { serveAllowedHosts: ["mypc.lan", "10.0.0.9", "[fe80::1%eth0]", " spaced.lan ", "with.port:PORT"] }) },
		asks: hosts(["localhost:PORT", "mypc.lan:PORT", "MyPC.lan:PORT", "mypc.lan", "10.0.0.9:PORT", "mypc.lan:1", "x.mypc.lan:PORT", "[fe80::1]:PORT", "[::ffff:10.0.0.9]:PORT", "spaced.lan", "with.port:PORT"]),
	},
	{
		name: "overridden",
		files: { "default.project.json": project(folder, { serveAllowedHosts: ["mypc.lan"] }) },
		args: ["--allowed-hosts", "other.lan,third.lan"],
		asks: hosts(["mypc.lan", "other.lan", "third.lan", "localhost"]),
	},
	{ name: "links", files: linked, asks: [["A"], ["B"], ["W"], ["O"], ["A", "B"], ["W", "O"], ["src.m"], ["src"]].map(names => ({ method: "POST", at: "/api/ref-patch", body: { sessionId: "SESSION", ids: names.map(n => `<game.${n}>`) } })) },
	{
		name: "files",
		files: { "default.project.json": project({ ...folder, src: { $path: "src" } }), "src/a.luau": "1", "src/b.server.luau": "1", "src/d/x.luau": "1", "src/d/y.luau": "1", "src/t.txt": "1" },
		steps: [
			["edit", write({ "src/a.luau": "2" })],
			["same contents", write({ "src/a.luau": "2" })],
			["empty", write({ "src/a.luau": "" })],
			["add", write({ "src/new.luau": "1" })],
			["rename", move("src/new.luau", "src/new2.luau")],
			["rename over", move("src/new2.luau", "src/a.luau")],
			["module to script", move("src/a.luau", "src/a.server.luau")],
			["two at once", write({ "src/b.server.luau": "2", "src/t.txt": "2" })],
			["add a folder", write({ "src/e/f/z.luau": "1", "src/e/w.luau": "1" })],
			["rename a folder", move("src/e", "src/g")],
			["remove a folder", remove("src/g")],
			["an init file", write({ "src/d/init.luau": "1" })],
			["edit the init file", write({ "src/d/init.luau": "2" })],
			["init to a script", move("src/d/init.luau", "src/d/init.server.luau")],
			["no init file", remove("src/d/init.server.luau")],
			["meta", write({ "src/d/init.meta.json": { ignoreUnknownInstances: true, properties: { Archivable: false } } })],
			["another meta", write({ "src/d/init.meta.json": { className: "Configuration", attributes: { a: 1 } } })],
			["no meta", remove("src/d/init.meta.json")],
			["meta of a script", write({ "src/b.meta.json": { properties: { Disabled: true } } })],
			["no meta of a script", remove("src/b.meta.json")],
			["file in place of a folder", s => (fs.rmSync(at(s, "src/d"), { recursive: true }), s.write({ "src/d.luau": "1" }))],
			["replace by a rename", s => (s.write({ "src/tmp~": "3" }), fs.renameSync(at(s, "src/tmp~"), at(s, "src/t.txt")))],
			["remove all", remove("src"), "ours keeps what was right, as the project is wrong now"],
			["bring it back", write({ "src/a.luau": "1" }), "Rojo does not hear of it any more"],
		],
	},
	{
		name: "models",
		files: { "default.project.json": project({ ...folder, m: { $path: "m.model.json" }, src: { $path: "src" } }), "m.model.json": { className: "Folder", children: [{ name: "x", className: "Part", properties: { Transparency: 0.5, Anchored: { Bool: true } } }, { name: "x", className: "Part" }, { name: "y", className: "Folder" }] }, "src/a.luau": "1" },
		steps: [
			["a property goes", write({ "m.model.json": { className: "Folder", children: [{ name: "x", className: "Part", properties: { Transparency: 0.5 } }, { name: "x", className: "Part" }, { name: "y", className: "Folder" }] } })],
			["one of two alike goes", write({ "m.model.json": { className: "Folder", children: [{ name: "x", className: "Part" }, { name: "y", className: "Folder" }] } }), "ours keeps the one that is the same, Rojo the first"],
			["another class", write({ "m.model.json": { className: "Folder", children: [{ name: "x", className: "SpawnLocation" }, { name: "y", className: "Folder" }] } })],
			["another name", write({ "m.model.json": { className: "Folder", children: [{ name: "x", className: "SpawnLocation" }, { name: "z", className: "Folder" }] } })],
			["another order", write({ "m.model.json": { className: "Folder", children: [{ name: "z", className: "Folder" }, { name: "x", className: "SpawnLocation" }] } })],
			["another class of the root", write({ "m.model.json": { className: "Model", children: [{ name: "z", className: "Folder" }, { name: "x", className: "SpawnLocation" }] } })],
		],
	},
	{
		name: "project",
		files: { "default.project.json": project({ ...folder, a: { ...folder, $properties: { Archivable: { Bool: false } } }, src: { $path: "src" } }), "src/x.luau": "1", "other/y.luau": "1" },
		steps: [
			["a property", write({ "default.project.json": project({ ...folder, a: { ...folder, $properties: { Archivable: { Bool: true } } }, src: { $path: "src" } }) })],
			["no property, and unknown ones go", write({ "default.project.json": project({ ...folder, a: { ...folder, $ignoreUnknownInstances: false }, src: { $path: "src" } }) })],
			["a mistake", write({ "default.project.json": '{ "name": "game", ' })],
			["an edit while it is wrong", write({ "src/x.luau": "2" })],
			["right again", write({ "default.project.json": project({ ...folder, b: folder, src: { $path: "other" } }) })],
			["the other path", write({ "other/y.luau": "2" })],
			["a new name", write({ "default.project.json": project({ ...folder, src: { $path: "other" } }, { name: "renamed", servePlaceIds: [3], placeId: 4 }) })],
			["a path that is missing", write({ "default.project.json": project({ ...folder, src: { $path: { optional: "missing" } } }, { name: "renamed", servePlaceIds: [3], placeId: 4 }) })],
			["it comes", write({ "missing/q.luau": "1" }), "Rojo does not hear of it"],
		],
	},
	{
		name: "blobs",
		files: { "default.project.json": project({ ...folder, x: { ...folder, $properties: { Some: { SharedString: "AAEC" }, Other: { NetAssetRef: "AAEC" } } } }) },
		steps: [
			["another blob", write({ "default.project.json": project({ ...folder, x: { ...folder, $properties: { Some: { SharedString: "AAED" }, Other: { NetAssetRef: "AAEC" } } } }) })],
			["no blob", write({ "default.project.json": project({ ...folder, x: { ...folder, $properties: { Other: { NetAssetRef: "AAED" } } } }) })],
			["a new one", write({ "default.project.json": project({ ...folder, x: folder, y: { ...folder, $properties: { Some: { SharedString: "AAEC" } } } }) })],
		],
	},
	{
		name: "relinked",
		files: linked,
		steps: [
			["the target comes", write({ "src/n.model.json": { className: "Folder", id: "later" } }), "Rojo sets it when the file that refers is read again"],
			["another target", write({ "src/m.model.json": { ...linked["src/m.model.json"], attributes: { Rojo_Target_PrimaryPart: "b" } } }), "Rojo sets the one before only now"],
			["the target goes", remove("src/n.model.json"), "Rojo leaves a Ref to nothing"],
			["no target", write({ "src/m.model.json": { className: "Model" } })],
		],
	},
];
