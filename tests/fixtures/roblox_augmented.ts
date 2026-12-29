// Interfaces of the library with members a program adds.
export {};
declare global { interface String { trim2(): string } interface Vector3 { doubled(): Vector3; tag: string } interface Player { points: number } interface Instances { Sword: Tool & { edge: number } } interface CreatableInstances { Sword: Tool & { edge: number } } }
declare const p: Player; declare const v: Vector3; declare const i: Instance;
print(p.points + 1, v.doubled().tag, v.add(v).tag, "abc".size());
if (i.IsA("Sword" as "Tool")) print(i.Name);
print(new Instance("Sword").edge);
