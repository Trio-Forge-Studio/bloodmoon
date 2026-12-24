// What rbxts-transform-debug (MIT, (c) 2020 Jonathan) declares, without its comments.
import { PackageJson } from "types-package-json";

export interface DbgExpressionInfo {
	readonly file: string;
	readonly lineNumber: number;
	readonly rawText: string;
	readonly isLuaTuple: boolean;
}
export type $DebugInfo = DbgExpressionInfo;
export interface FileInfo {
	readonly filePath: string;
	readonly lineNumber: number;
}
export interface PackageJsonInfo extends Readonly<PackageJson> {
	readonly [value: string]: unknown;
}
export declare const $package: PackageJsonInfo;
export declare const $file: FileInfo;
export function $dbg<T>(expression: T): T;
export function $dbg<T>(expression: T, customHandler: (value: Readonly<T>, debug: DbgExpressionInfo) => void): T;
export function $print(...params: unknown[]): void;
export function $assert<T>(condition: T, message?: string): asserts condition;
export function $keysof<T>(): keyof T;
export function $keysof<T>(value: T): keyof T;
export function $warn(...params: unknown[]): void;
export function $error(message: string, level?: number): never;
export function $nameof<T>(): string;
export function $nameof(value: unknown): string;
export interface $git {
	readonly Branch: string;
	readonly Commit: string;
	readonly CommitHash: string;
	readonly LatestTag: string;
	readonly ISODate: string;
	readonly Timestamp: number;
}
type $GitProps<K extends keyof $git> = Pick<$git, K>;
export function $git(): $git;
export function $git<K extends keyof $git>(...props: K[]): $GitProps<K>;
interface CompileTimeKind {
	DateTime: DateTime;
	UnixTimestamp: number;
	UnixTimestampMillis: number;
	["ISO-8601"]: string;
}
export function $compileTime(): number;
export function $compileTime<TKind extends keyof CompileTimeKind>(outputAs: TKind): CompileTimeKind[TKind];
