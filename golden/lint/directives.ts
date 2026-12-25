// rules: roblox-ts/no-null, roblox-ts/lua-truthiness, roblox-ts/prefer-task-library
/* eslint roblox-ts/lua-truthiness: "warn" */
declare const n: number;

export const a = null; // eslint-disable-line
export const b = null; // eslint-disable-line roblox-ts/no-null
export const c = null; // eslint-disable-line roblox-ts/lua-truthiness
export const d = n && null; // eslint-disable-line roblox-ts/lua-truthiness -- it is known
export const e = null; /* eslint-disable-line roblox-ts/no-null, roblox-ts/lua-truthiness */

// eslint-disable-next-line
export const f = null;
// eslint-disable-next-line roblox-ts/no-null
export const g = null;
export const h = null;
/* eslint-disable-next-line
   roblox-ts/no-null -- over
   several lines */
export const i = null;

/* eslint-disable roblox-ts/no-null */
export const j = null;
wait(n && 1);
/* eslint-enable roblox-ts/no-null */
export const k = null;

/* eslint-disable */
export const l = null;
/* eslint-enable roblox-ts/no-null */
export const m = null;
wait();
/* eslint-enable */ export const o = null; /* eslint-disable */ export const p = null;
/* eslint-enable */

// eslint-disable
export const q = null;
/** eslint-disable */
export const r = null;
const text = "/* eslint-disable */";
export const s = [null, text, `/* eslint-disable */ ${null /* eslint-disable-line */}`];
/* eslint-disable-line
*/ export const t = null;
export const u = null; // eslint-disable-line "roblox-ts/no-null" --not a reason
export const v = null; // eslint-disable-line no-console
