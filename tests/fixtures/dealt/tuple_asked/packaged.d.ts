// Nothing checks what is declared here, as in a package. So this shows on one core too.
export interface Packaged extends LuaTuple<[number, string]> {}
export interface Spread extends LuaTuple<[number, string]> {}
export interface Taken extends LuaTuple<[number, string]> {}
