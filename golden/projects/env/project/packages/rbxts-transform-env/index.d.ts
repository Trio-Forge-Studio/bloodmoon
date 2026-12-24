// What rbxts-transform-env (MIT, (c) 2020 Jonathan) declares, without its comments.
export namespace $env {
	export function string(name: string): string | undefined;
	export function string(name: string, defaultValue: string): string;
	export function boolean(name: string): boolean;
	export function boolean(name: string, defaultValue: boolean): boolean;
	export function number(name: string): number | undefined;
	export function number(name: string, defaultValue: number): number;
}

export const $NODE_ENV: string;
