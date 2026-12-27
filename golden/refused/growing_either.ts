// What a variable that begins as `[]` is after a list of one kind or another, or no list, is put into it.
declare const more: boolean;
declare const fixed: readonly number[];
declare const some: number[] | undefined;
export {};
// ---
let c = []; c = more ? [1] : ["a"]; const q: never = c;
let c = []; while (more) { c = more ? [1] : ["a"]; } const q: never = c;
let c = []; c = fixed; const q: never = c;
let c = []; c = more ? [1] : fixed; const q: never = c;
let c = []; c = some; const q: never = c;
