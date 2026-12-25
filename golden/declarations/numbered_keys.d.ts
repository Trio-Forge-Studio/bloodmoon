interface Numbered {
    5: string;
    7: string;
}
export declare function named(key: keyof Numbered): keyof Numbered;
export declare function scale(size?: string): 5 | 7 | 1.5 | 2;
export {};
