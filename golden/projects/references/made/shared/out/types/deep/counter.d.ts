import { Side } from "../../../common/src";
export interface Counted {
    readonly count: number;
    side: Side;
}
export declare class Counter implements Counted {
    count: number;
    side: Side;
    add(by?: number): this;
}
