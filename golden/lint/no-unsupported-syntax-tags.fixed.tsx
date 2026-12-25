// rules: roblox-ts/no-unsupported-syntax, roblox-ts/no-invalid-identifier, roblox-ts/no-any [{ "fixToUnknown": true }]
export const a = <globalThis />;
export const b = <globalThis.prototype.c globalThis={globalThis} prototype={a.prototype}>globalThis /a/ {/b/}</globalThis.prototype.c>;
export const c = <T,>(local: T) => <a.globalThis {...globalThis}>{...[local]}</a.globalThis>;
export const d = <Box<unknown> key="any" />;
