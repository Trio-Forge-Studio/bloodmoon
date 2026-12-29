// By hand: what the reference describes but a generated line cannot say, and the names that every script has.

// --- Events

/** What an event gives back when somebody listens to it. */
interface RBXScriptConnection {
	/** Whether the listener still hears the event. */
	readonly Connected: boolean;
	/** Stops the listener. */
	Disconnect(): void;
}

/** An event. `T` is the function that listens to it. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/RBXScriptSignal) */
interface RBXScriptSignal<T extends Callback = Callback> {
	/** Calls `callback` each time the event fires. */
	Connect(callback: T): RBXScriptConnection;
	/** Like `Connect`, but the calls run in parallel, for scripts under an `Actor`. */
	ConnectParallel(callback: T): RBXScriptConnection;
	/** Calls `callback` the next time the event fires, and never again. */
	Once(callback: T): RBXScriptConnection;
	/** Waits until the event fires, and gives what it fired with. @yields */
	Wait(): LuaTuple<Parameters<T>>;
}

// --- Instances

interface InstanceConstructor {
	/** Makes an instance of a class. Set `Parent` last: an instance in the game tells everybody of each change. */
	new <T extends keyof CreatableInstances>(className: T, parent?: Instance): CreatableInstances[T];
	/** Makes an instance of the same class with the same properties, tags and attributes, but without children. */
	readonly fromExisting: <T extends Instance>(existingInstance: T) => T;
}
declare const Instance: InstanceConstructor;

/** What an attribute can hold. */
type AttributeValue =
	| string
	| number
	| boolean
	| UDim
	| UDim2
	| BrickColor
	| Color3
	| Vector2
	| Vector3
	| CFrame
	| NumberSequence
	| ColorSequence
	| NumberRange
	| Rect
	| Font
	| EnumItem;

/** What a method takes for an item of an enum: the item, its name or its number. */
type EnumInput<T extends EnumItem> = T | T["Name"] | T["Value"];

/** What `TweenService` can move from one value to another. */
type Tweenable = number | boolean | CFrame | Rect | Color3 | UDim | UDim2 | Vector2 | Vector2int16 | Vector3 | EnumItem;

// --- Shared tables

/** What a shared table can hold. */
type SharedTableValue = AttributeValue | SharedTable | vector;

/** A table that scripts under different actors share. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/SharedTable) */
type SharedTable = { readonly _nominal_SharedTable: unique symbol } & { [key: string | number]: SharedTableValue | undefined };

interface SharedTableConstructor {
	/** Makes a shared table, empty or with what `from` holds. */
	new (from?: object): SharedTable;
	/** Takes everything out. */
	readonly clear: (table: SharedTable) => void;
	/** Makes a copy. With `deep`, of the shared tables in it too. */
	readonly clone: (table: SharedTable, deep?: boolean) => SharedTable;
	/** Makes a copy that nobody can change. With `deep`, of the shared tables in it too. */
	readonly cloneAndFreeze: (table: SharedTable, deep?: boolean) => SharedTable;
	/** Adds `by` to a number, with no other script in between, and gives what it was. */
	readonly increment: (table: SharedTable, key: string | number, by: number) => number;
	readonly isFrozen: (table: SharedTable) => boolean;
	/** How many elements it has. */
	readonly size: (table: SharedTable) => number;
	/** Puts what `change` gives in the place of the old value, with no other script in between. */
	readonly update: (table: SharedTable, key: string | number, change: (old: SharedTableValue | undefined) => SharedTableValue | undefined) => void;
}
declare const SharedTable: SharedTableConstructor;

// --- Names that every script has

/** The game: the root of everything, and the way to its services. */
declare const game: DataModel;
/** The 3D world. */
declare const workspace: Workspace;
/** The script that runs this code. */
declare const script: LuaSourceContainer;
/** A table that all scripts on the same side share. */
declare const shared: object;

/** Runs a module script, if it did not run yet, and gives what it returns. A number is the id of an asset. */
declare function require(module: ModuleScript | number): unknown;

/** Seconds since this server or player started to run the game. */
declare function time(): number;
/** Seconds since 1970, by the clock of this device. */
declare function tick(): number;
/** Writes to the output in yellow. */
declare function warn(...values: unknown[]): void;
/** The settings that the player chose in Roblox's own menu. */
declare function UserSettings(): UserSettings;
/** The settings of Studio. */
declare function settings(): GlobalSettings;
/** @deprecated Use `task.wait`. */
declare function wait(seconds?: number): LuaTuple<[waited: number, now: number]>;
/** @deprecated Use `task.spawn` or `task.defer`. */
declare function spawn(callback: (waited: number, now: number) => void): void;
/** @deprecated Use `task.delay`. */
declare function delay(seconds: number, callback: (waited: number, now: number) => void): void;
/** @deprecated Use `os.clock`. */
declare function elapsedTime(): number;
/** @deprecated */
declare function version(): string;

/** Roblox's scheduler. */
declare namespace task {
	/** Runs a function or thread now, and goes on here once it ends or waits. */
	function spawn<T extends unknown[]>(callback: (...values: T) => unknown, ...values: T): thread;
	function spawn(thread: thread, ...values: unknown[]): thread;
	/** Runs a function or thread at the end of this round. */
	function defer<T extends unknown[]>(callback: (...values: T) => unknown, ...values: T): thread;
	function defer(thread: thread, ...values: unknown[]): thread;
	/** Runs a function or thread after so many seconds. */
	function delay<T extends unknown[]>(seconds: number, callback: (...values: T) => unknown, ...values: T): thread;
	function delay(seconds: number, thread: thread, ...values: unknown[]): thread;
	/** Waits for so many seconds, or a frame, and gives how long it was. @yields */
	function wait(seconds?: number): number;
	/** Stops a thread for good. */
	function cancel(thread: thread): void;
	/** From here on the code runs in parallel. For scripts under an `Actor`. @yields */
	function desynchronize(): void;
	/** From here on the code runs one after the other again. @yields */
	function synchronize(): void;
}
