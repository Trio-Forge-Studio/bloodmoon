export interface Read extends LuaTuple<[number, string]> {}
export interface Bounded extends LuaTuple<[number, string]> {}
export interface OfClass extends LuaTuple<[number, string]> {}
export interface Spread extends LuaTuple<[number, string]> {}
export interface OfParam extends LuaTuple<[number, string]> {}
export interface Given extends LuaTuple<[number, string]> {}
export interface Taken extends LuaTuple<[number, string]> {}
export interface Rows extends IterableFunction<Given> {}
