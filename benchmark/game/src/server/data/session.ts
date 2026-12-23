import { DataHandle } from "./profile-store";

export type SessionState = "loading" | "active" | "releasing";

interface Session<T> {
	state: SessionState;
	data?: T;
	handle?: DataHandle<T>;
	dirty: boolean;
}

/** Which players have data loaded, and what it is now. */
export class SessionCache<T extends object> {
	private readonly sessions = new Map<Player, Session<T>>();

	begin(player: Player) {
		if (this.sessions.has(player)) return false;
		this.sessions.set(player, { state: "loading", dirty: false });
		return true;
	}

	activate(player: Player, handle: DataHandle<T>, data: T): boolean {
		const session = this.sessions.get(player);
		// The player may have left while the data was loading.
		if (!session || session.state !== "loading") return false;
		session.state = "active";
		session.handle = handle;
		session.data = data;
		return true;
	}

	get(player: Player): T | undefined {
		const session = this.sessions.get(player);
		return session?.state === "active" ? session.data : undefined;
	}

	set(player: Player, data: T) {
		const session = this.sessions.get(player);
		if (session?.state !== "active") return false;
		session.data = data;
		session.dirty = true;
		return true;
	}

	stateOf(player: Player): SessionState | undefined {
		return this.sessions.get(player)?.state;
	}

	active(): Player[] {
		const players = new Array<Player>();
		for (const [player, session] of this.sessions) if (session.state === "active") players.push(player);
		return players;
	}

	/** Writes what changed since the last flush into each handle, and answers how many there were. */
	flush(save: boolean): number {
		let written = 0;
		for (const [, session] of this.sessions) {
			if (session.state !== "active" || !session.dirty || !session.handle || !session.data) continue;
			session.handle.write(session.data);
			if (save) session.handle.save();
			session.dirty = false;
			written++;
		}
		return written;
	}

	end(player: Player): T | undefined {
		const session = this.sessions.get(player);
		if (!session) return undefined;
		session.state = "releasing";
		this.sessions.delete(player);
		if (session.handle && session.data) {
			session.handle.write(session.data);
			session.handle.release();
		}
		return session.data;
	}
}
