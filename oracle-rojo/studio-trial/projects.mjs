// The projects of the trial, and the empty place that they go into.
import fs from "node:fs";
import path from "node:path";

export function put(home, files) {
	for (const [name, text] of Object.entries(files)) {
		const to = path.join(home, name);
		fs.mkdirSync(path.dirname(to), { recursive: true });
		fs.writeFileSync(to, typeof text === "object" && !Buffer.isBuffer(text) ? JSON.stringify(text, null, "\t") : text);
	}
}

/** The place before anything is served. Studio reads no `Position` from a file, only a `CFrame`. `Stray` is where the project has a folder of its own, so it has to go. `Stays` is not. */
export const PLACE = {
	name: "place",
	tree: {
		$className: "DataModel",
		Workspace: { Baseplate: { $className: "Part", $properties: { Anchored: true, Size: [256, 4, 256], CFrame: [0, -20, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1], Color: [0.4, 0.4, 0.4] } } },
		ReplicatedStorage: { Shared: { $className: "Folder", Stray: { $className: "Folder" } }, Stays: { $className: "Folder" } },
	},
};

export const project = (change = tree => tree) => ({
	name: "bloodmoon-trial",
	tree: change({
		$className: "DataModel",
		ReplicatedStorage: { Shared: { $path: "out/shared" }, Include: { $path: "include" }, Data: { $path: "data" } },
		ServerScriptService: { Server: { $path: "out/server" } },
		Workspace: {
			$properties: { Gravity: 50 },
			Things: { $path: "models" },
			Block: { $className: "Part", $id: "block", $properties: { Anchored: true, Size: [8, 1, 8], Position: [0, 10, 0], Color: [1, 0, 0], Material: "Neon" }, $attributes: { Price: 12, Label: "über" }, Child: { $className: "Folder" } },
			Link: { $className: "ObjectValue", $attributes: { Rojo_Target_Value: "block" } },
		},
		Lighting: { $properties: { ClockTime: 18, Ambient: [1, 0.5, 0], Brightness: 3 } },
		SoundService: { $properties: { DistanceFactor: 5 } },
		Players: { $properties: { CharacterAutoLoads: false } },
	}),
});

export const things = (color = [0, 0, 1]) => ({
	ClassName: "Model",
	Children: [
		{ Name: "Ball", ClassName: "Part", Properties: { Anchored: true, Shape: "Ball", Size: [6, 6, 6], Position: [16, 6, 0], Color: color, Tags: ["Round", "Trial"] }, attributes: { Weight: 2.5 } },
		{ Name: "Sword", ClassName: "Part", Properties: { Anchored: true, Size: [1, 1, 4], Position: [-16, 8, 0] }, Children: [{ Name: "Mesh", ClassName: "SpecialMesh", Properties: { MeshType: "FileMesh", MeshId: "rbxasset://fonts/sword.mesh", TextureId: "rbxasset://textures/SwordTexture.png", Scale: [4, 4, 4] } }] },
		// Its mesh is something that no plugin can set by itself.
		{ Name: "MeshPart", ClassName: "MeshPart", Properties: { Anchored: true, Size: [4, 4, 8], Position: [-24, 8, 0], MeshId: "rbxasset://fonts/sword.mesh", Color: [1, 1, 0] } },
		{ Name: "Light", ClassName: "Part", Properties: { Anchored: true, Position: [24, 8, 0] }, Children: [{ Name: "Fire", ClassName: "ParticleEmitter", Properties: { Rate: 7, Color: { ColorSequence: { keypoints: [{ time: 0, color: [1, 0, 0] }, { time: 1, color: [1, 1, 0] }] } } } }] },
	],
});

/** The small project, but for its packages. `unions` is a model with three of them. */
export const small = unions => ({
	"package.json": { name: "bloodmoon-trial", version: "0.0.0", private: true },
	"tsconfig.json": {
		compilerOptions: {
			allowSyntheticDefaultImports: true, downlevelIteration: true, module: "commonjs", moduleResolution: "Node", noLib: true, resolveJsonModule: true,
			forceConsistentCasingInFileNames: true, moduleDetection: "force", strict: true, target: "ESNext", typeRoots: ["node_modules/@rbxts"], rootDir: "src", outDir: "out",
		},
		include: ["src"],
	},
	"default.project.json": project(),
	"src/shared/hello.ts": 'export const hello = "one";\n',
	"src/shared/other.ts": "export const other = 1;\n",
	"src/shared/deep/third.ts": "export const third = 1;\n",
	"src/server/main.server.ts": 'import { hello } from "../shared/hello";\nprint(hello);\n',
	"data/config.json": { speed: 1 },
	"data/levels.toml": "first = 1\n",
	"data/words.csv": "Key,Source,en\nhi,Hi,Hi\n",
	"data/note.txt": "one",
	"data/plain.luau": "return 1\n",
	"models/shapes.model.json": things(),
	"models/unions.rbxm": unions,
});
