export const enum LogLevel {
	Debug,
	Info,
	Warn,
	Error,
}

let minimum = LogLevel.Info;

export function setLogLevel(level: LogLevel) {
	minimum = level;
}

export class Logger {
	constructor(private readonly scope: string) {}

	debug(...args: unknown[]) {
		if (minimum <= LogLevel.Debug) print(`[${this.scope}]`, ...args);
	}

	info(...args: unknown[]) {
		if (minimum <= LogLevel.Info) print(`[${this.scope}]`, ...args);
	}

	warn(...args: unknown[]) {
		if (minimum <= LogLevel.Warn) warn(`[${this.scope}]`, ...args);
	}

	error(...args: unknown[]) {
		warn(`[${this.scope}] error:`, ...args);
	}

	child(name: string) {
		return new Logger(`${this.scope}/${name}`);
	}
}
