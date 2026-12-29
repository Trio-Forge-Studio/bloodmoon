// Types that nest themselves deeper each time: the third one does not fit.
// known: whether a type nests too deep hangs on the order in which its instances were made
export interface Row<T> { value:T; children:Row<T[]> }
export interface View<T> { value:string | string[]; children:View<T[]> }
export declare const nested: Row<string[][]>;
