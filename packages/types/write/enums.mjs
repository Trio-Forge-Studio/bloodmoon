// The enums. The compiler reads this file without parsing it as long as every line keeps this form: change it only together with
// `packages/compiler/src/library/enum_text.blood`.
import { comment, plain } from "./reference.mjs";

const HEAD = `type Enums = typeof Enum;
interface EnumItem {
    Name: string;
    Value: number;
    EnumType: Enum;
    IsA<T extends Exclude<keyof typeof Enum, "GetEnums">>(name: T): this is (typeof Enum)[T][Exclude<keyof (typeof Enum)[T], "GetEnumItems" | "FromName" | "FromValue">];
}
interface Enum {
    GetEnumItems(): EnumItem[];
    FromName(name: string): EnumItem | undefined;
    FromValue(value: number): EnumItem | undefined;
}
declare namespace Enum {
    export function GetEnums(this: Enums): Enum[];
`;
const TAIL = `}
/** An item of an enum, its name or its number. */
type CastsToEnum<T extends EnumItem> = T | T["Name" | "Value"];
`;

export function writeEnums(enums) {
	let text = HEAD;
	for (const e of enums) {
		const items = [...e.items].sort((a, b) => a.value - b.value || (a.name < b.name ? -1 : 1));
		text += comment("    ", e) + `    export namespace ${e.name} {\n`;
		for (const i of items) {
			text += comment("        ", i);
			text += `        export interface ${i.name} extends globalThis.EnumItem {\n`;
			text += `            Name: "${i.name}";\n            Value: ${i.value};\n            EnumType: typeof globalThis.Enum.${e.name};\n        }\n`;
			text += `        export const ${i.name}: ${i.name};\n`;
		}
		for (const [old, now] of Object.entries(e.also ?? {})) {
			text += `        /** @deprecated ${plain(`Use \`${now}\`.`)} */\n        export const ${old}: ${now};\n`;
		}
		text += `        export function GetEnumItems(this: globalThis.Enum): Array<globalThis.Enum.${e.name}>;\n`;
		text += `        export function FromName(this: globalThis.Enum, name: string): globalThis.Enum.${e.name} | undefined;\n`;
		text += `        export function FromValue(this: globalThis.Enum, value: number): globalThis.Enum.${e.name} | undefined;\n    }\n`;
		text += `    export type ${e.name} = ${items.map(i => `${e.name}.${i.name}`).join(" | ")};\n`;
	}
	return text + TAIL;
}
