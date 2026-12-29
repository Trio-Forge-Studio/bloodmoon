// The same, where it is the overload that shows it.
// known: as for nested_error
export interface Row<T> { value:T; children:Row<T[]> }
export interface View<T> { value:string | string[]; children:View<T[]> }
export declare const nested: Row<string[][]>;
