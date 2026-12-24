export declare const shape: import("./shapes").Shape;
export declare const round: import("./shapes").Round<import("./shapes").Named>;
export declare const rounds: import("./shapes").Round<import("./shapes").Named>[];
export declare const kind: import("./shapes").Kind;
export declare const later: import("./shapes").Later;
export declare const hammer: import("./shapes").Tools.Hammer;
export declare const far: import("./far").Far;
export declare const farther: Map<string, import("./far").Farther>;
export declare function named(): import("./shapes").Named | undefined;
export declare class Holder {
    far: import("./far").Far;
    list: import("./far").Far[];
    store: import("@rbxts/kit").Store;
}
export declare const store: import("@rbxts/kit").Store;
export declare const slot: import("@rbxts/kit/out/deep").Slot;
export declare const part: import("@rbxts/kit/out/deep/part").Part2;
export declare const thing: import("@rbxts/plain").Plain;
export declare const used: import("@rbxts/plain/lib/tool").Tool;
