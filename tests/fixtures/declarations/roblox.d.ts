export declare const a1: Vector3, a2: Instance | undefined, a3: Enum.Material, a5: Map<string, AttributeValue>;
export declare const b1: Player[], b2: Model | undefined, b3: RBXScriptSignal<(otherPart: BasePart) => void>, b4: Instance | undefined, b5: boolean;
export declare const c1: Players, c2: Part, c3: Camera | undefined;
export declare const d1: number, d3: number, d5: string, d6: string[], d7: number;
export declare const e1: Map<Player, number>, e2: Part[], e3: CFrame, e4: Enum.Material.Plastic, e5: {
    part: Part;
    e: Enum.Material.Plastic;
};
export declare function f1(p: Player): number;
export declare function f2(p: Player): Instance | undefined;
export declare function f3(i: Instance): Instance[];
export declare const f4: (x: number) => Vector3;
export declare const g1: RBXScriptConnection, g2: string[], g3: LuaTuple<number[]>, g5: LuaTuple<[string, number]>;
export declare function h(): Promise<Part>;
export declare const i1: number | undefined, i2: number, i3: number;
export declare class Door {
    readonly part: Part;
    private open;
    onTouch: RBXScriptConnection;
    size(): Vector3;
}
