export declare class Round<T = number> {
    held?: T;
}
export declare enum Kind {
    Flat = 0,
    Deep = 1
}
export type Handler = (kind: Kind) => void;
export interface Named {
    name: string;
}
declare class Late {
    late: boolean;
}
export { Late as Later };
export declare namespace Tools {
    interface Hammer {
        weight: number;
    }
}
export default class Main {
    main: number;
}
