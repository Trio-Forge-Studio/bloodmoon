import { lit } from "./lit";
export declare const lits: ReturnType<typeof lit<number>> | ReturnType<typeof lit<string>> | ReturnType<typeof lit<boolean>>;
export declare const nests: {
    a: number;
    made: {
        deep: string;
    };
} | {
    a: number;
    made: {
        deep: number;
    };
};
export declare const twices: {
    made: {
        made: string;
    };
} | {
    made: {
        made: number;
    };
};
export declare const seconds: {
    x: string;
    y: string;
} | {
    x: string;
    y: number;
};
export declare const boxes: {
    made: string;
} | {
    made: number;
};
export declare const held: string | number | boolean;
