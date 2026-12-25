export type Delta = {
    extra: boolean;
} & {
    more?: Vector3;
};
export interface Alpha {
    hp: number;
    name?: string;
}
export declare let x: Alpha | Delta;
