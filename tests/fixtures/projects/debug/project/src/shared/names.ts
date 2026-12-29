import { $compileTime, $file, $git, $nameof, $package } from "rbxts-transform-debug";

interface Item<T> { value: T }
namespace Space { export interface Inner {} }

export const names = [
	$nameof<Item<string>>(),
	$nameof<Space.Inner>(),
	$nameof<string>(),
	$nameof<unknown>(),
	$nameof(names),
	$nameof(script.Name),
	$nameof("text"),
	$nameof<Item<string>>().size(),
];

export class Named {
	which() { return $nameof(this); }
}

export const file = [$file.filePath, $file.lineNumber, $file.filePath.size()];
export const { version, name } = { version: $package.version, name: $package.name };
export const about = $package.description;
export const isPrivate = $package.private;
export const level = $package.level;

// The author.
export const author = $package.author;
export function twice() {
	const again = $package.author;
	return [again, $package.author, $package.absent];
}

export const all = $git();
export const some = $git("Commit", "Branch");
export const branch = $git().Branch;
export const tag = $git().LatestTag;
export const hash = $git().CommitHash;
export const date = [$git().ISODate, $git().Timestamp];

export const time = $compileTime();
export const millis = $compileTime("UnixTimestampMillis");
export const iso = $compileTime("ISO-8601");
export const when = $compileTime("DateTime");
export const sum = $compileTime() + $git().Timestamp;
