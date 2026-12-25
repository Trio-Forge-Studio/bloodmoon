export interface Shape { size: Vector3 }
export const enum Kind { A, B }
export default class Def implements Shape { size = Vector3.zero; }
export function make(): Shape { return new Def(); }
