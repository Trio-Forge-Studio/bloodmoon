import ProfileStore from "@rbxts/profile-store";
import { RunService } from "@rbxts/services";
import { Logger } from "../../shared/util/logger";
import { deepCopy } from "../../shared/util/deep";

const log = new Logger("profiles");

/** One player's saved data, however it is stored. */
export interface DataHandle<T> {
	read(): unknown;
	write(data: T): void;
	save(): void;
	release(): void;
	/** Called when the session ends without being asked to, as when another server takes it. */
	onLost(listener: () => void): void;
}

export interface DataBackend<T> {
	readonly name: string;
	open(userId: number): Promise<DataHandle<T>>;
}

class MemoryHandle<T> implements DataHandle<T> {
	private current: unknown;

	constructor(
		private readonly saved: Map<number, unknown>,
		private readonly userId: number,
	) {
		this.current = saved.get(userId);
	}

	read() {
		return this.current === undefined ? undefined : deepCopy(this.current);
	}

	write(data: T) {
		this.current = data;
	}

	save() {
		this.saved.set(this.userId, this.current);
	}

	release() {
		this.save();
	}

	onLost() {}
}

/** Keeps data in memory only: for Studio without API access, tests, and anywhere DataStores fail. */
export class MemoryBackend<T> implements DataBackend<T> {
	readonly name = "memory";
	private readonly saved = new Map<number, unknown>();

	open(userId: number): Promise<DataHandle<T>> {
		return Promise.resolve(new MemoryHandle<T>(this.saved, userId));
	}
}

class ProfileHandle<T extends object> implements DataHandle<T> {
	constructor(private readonly profile: ProfileStore.Profile<T>) {}

	read(): unknown {
		// What is stored may be of an older version; it is read raw and migrated by the caller.
		return this.profile.Data;
	}

	write(data: T) {
		this.profile.Data = data;
	}

	save() {
		this.profile.Save();
	}

	release() {
		this.profile.EndSession();
	}

	onLost(listener: () => void) {
		this.profile.OnSessionEnd.Connect(listener);
	}
}

/** Saved through ProfileStore, which owns session locking and autosaving. */
export class ProfileStoreBackend<T extends object> implements DataBackend<T> {
	readonly name: string;
	private readonly store: ProfileStore.Store<T>;

	constructor(storeName: string, template: T, mock = false) {
		const store = ProfileStore.New<T>(storeName, template);
		this.store = mock ? (store.Mock as ProfileStore.Store<T>) : store;
		this.name = mock ? `${storeName} (mock)` : storeName;
	}

	open(userId: number): Promise<DataHandle<T>> {
		return new Promise((resolve, reject) => {
			const profile = this.store.StartSessionAsync(`player_${userId}`, { Cancel: () => false });
			if (!profile.IsActive()) return reject(`no session for ${userId}`);
			profile.AddUserId(userId);
			resolve(new ProfileHandle(profile));
		});
	}
}

/**
 * The real store on live servers; its mock in Studio, so that testing never touches real data;
 * memory when ProfileStore cannot even start, as outside Roblox.
 */
export function createBackend<T extends object>(storeName: string, template: T): DataBackend<T> {
	const [ok, backend] = pcall(() => new ProfileStoreBackend(storeName, template, RunService.IsStudio()));
	if (ok) return backend;
	log.warn("ProfileStore is unavailable, keeping data in memory:", backend);
	return new MemoryBackend<T>();
}
