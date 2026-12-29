declare const pair: [number, string];
declare const other: { 0: number };
declare const either: [number, string] | { 0: number; 1: string };
// ---
print({ ...pair, ...other }[0]); // missed: the tuple counts from 1 in Luau, and the object from 0
print({ ...other, ...pair }[0]); // missed: the tuple counts from 1 in Luau, and the object from 0
print({ ...either }[0]); // missed: the tuple counts from 1 in Luau, and the object from 0
