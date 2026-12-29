import type {Row,View} from "./a";
declare const x: Row<string>;
declare function pick(y:View<string>):number;
declare function pick(y:unknown):string;
export const result = pick(x)+1;
