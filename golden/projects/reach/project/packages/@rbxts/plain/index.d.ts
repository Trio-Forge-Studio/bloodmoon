import { Tool } from "./lib/tool";
export interface Plain { x: number }
declare function plain(): Plain;
export function tool(): Tool;
export default plain;
