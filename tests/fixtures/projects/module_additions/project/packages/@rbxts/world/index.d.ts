export * from "./more";
export { Renamed as Shown } from "./more";
export interface Options { deep: boolean }
export class World<T = unknown> { constructor(name: string); readonly name: string; get(key: string): T | undefined }
export declare namespace Tools { function first(): number; interface Tool { name: string } }
export default function make(): World;
