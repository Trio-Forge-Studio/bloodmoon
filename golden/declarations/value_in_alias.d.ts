type Net<T> = {
    value: T;
};
interface Pack<T extends Net<any>> {
    listen: (f: (data: T["value"], player?: Player) => void) => void;
}
type struct<T extends {
    [index: string]: Net<any>;
}> = Net<{
    [K in keyof T]: T[K]["value"];
}>;
declare function struct<T extends {
    [index: string]: Net<any>;
}>(s: T): struct<T>;
export declare const kept: {
    a: Pack<struct<{
        x: struct<{
            y: Net<number>;
        }>;
    }>>;
};
export {};
