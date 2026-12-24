declare const part: Part;
declare const model: Model;
declare const player: Player;
declare const thing: Instance;
declare const maybe: BasePart | undefined;
declare const v: Vector3;
declare const cf: CFrame;
declare const remote: RemoteEvent<(amount: number, why?: string) => void>;
declare const ask: RemoteFunction<(id: number) => string>;
declare const value: unknown;
declare const material: Enum.Material;
// ---
part.Parent = undefined;
print(maybe.Name);
print(maybe?.Name.size());
{ if (thing.IsA("BasePart")) print(thing.Size); }
{ if (classIs(thing, "Part")) print(thing.Size); }
{ if (classIs(thing, "BasePart")) print(1); }
print(new Instance("Part", 5));
print(new Vector3(1, 2, "3"));
print(v + v);
print(v.add(5));
print(v.mul("x"));
print(cf.mul(v).X);
print(cf.mul(cf).X);
print(v === cf);
print(v < v);
remote.FireServer("x");
remote.FireServer(1, 2);
remote.FireClient(player, "x");
remote.OnServerEvent.Connect((p, amount) => print(p.Name, amount + 1));
ask.InvokeServer("x");
ask.OnServerInvoke = (p, id) => 5;
{ if (material === Enum.Material.Wood) print(material === Enum.Material.Neon); }
print(model.FindFirstChild(5));
print(model.WaitForChild("x").Name);
print(model.PrimaryPart.Position);
new TweenInfo("x");
game.GetService("TweenService").Create(part, new TweenInfo(1), { Size: 1 });
print(math.max("x"));
print(string.format("x"));
task.wait("x");
print(workspace.Gravity.X);
print(script.Parent.Name);
print("abc".split("").join(5));
print(Color3.fromRGB("x"));
const inst: Instance = part; print(inst);
const back: Part = inst2; print(back);
const lit: { Name: string } = part; print(lit);
print(part.Sise);
print(part.name);
part.Size = 5;
part.Size.X = 5;
part.ClassName = "Part";
part.Anchored = "yes";
part.Material = Enum.KeyCode.A;
part.Material = "Wood";
part.Material = Enum.Material.Wod;
part.Parent = 5;
part.Name = 5;
print(thing.Size);
{ if (!thing.IsA("BasePart")) print(thing.Size); }
{ if (thing.IsA("Bsepart")) print(1); } // wording: TypeScript names a type written `keyof Objects` so
print(game.GetService("Player"));
print(game.GetService("Players").LocalPlayer.Nam);
print(game.Workspace.Baseplate);
print(new Instance("Prt")); // wording: TypeScript names a type written `keyof CreatableInstances` so
print(new Instance("BasePart")); // wording: TypeScript names a type written `keyof CreatableInstances` so
print(new Vector3(1, 2, 3, 4));
print(new CFrame("x"));
print(v.mul(cf));
print(cf.mul(5));
print(cf.sub(cf));
v.X += 1;
part.Touched.Connect((other: number) => print(other));
part.Touched.Connect((other) => print(other.Size, other.Nme));
part.Touched.Connect((a, b) => print(a, b));
part.Touched.Fire(part);
part.Touched.Connect();
part.GetPropertyChangedSignal("Sise").Connect(() => print(1)); // wording: TypeScript shortens long unions, and orders this one as it met its names
part.GetPropertyChangedSignal("Size").Connect((x) => print(x));
part.GetPropertyChangedSignal("Destroy"); // wording: TypeScript shortens long unions, and orders this one as it met its names
remote.FireServer();
remote.FireClient(1);
remote.FireAllClients(1, "x", 2);
remote.OnClientEvent.Connect((amount, why) => print(amount + 1, why.size()));
{ const s: number = ask.InvokeServer(1); print(s); }
print(typeIs(value, "Vectr3")); // wording: TypeScript names a type written `keyof CheckableTypes` so
{ if (typeIs(value, "Vector3")) print(value.X, value.W); }
{ if (typeIs(value, "table")) print(value.x); }
print(material.Value.size()); // wording: TypeScript shortens long unions
print(material.Nme);
{ const m: Enum.Material.Wood = material; print(m); }
{ const m: Enum.Mat = material; print(m); }
{ const m: Enum = material; print(m); }
print(material === Enum.KeyCode.A);
print(model.FindFirstChild("x").Name);
print(model.WaitForChild("x", 5).Name);
print(model.GetChildren()[0].Size);
model.PivotTo(v);
game.GetService("TweenService").Create(part, new TweenInfo(1), { Sise: 1 });
game.GetService("TweenService").Create(part, new TweenInfo(1), { Name: "x" });
print(math.maximum(1));
task.spawn((n: number) => print(n), "x");
task.delay(1);
print(os.date("x").year);
print(script.Source);
print(tostring());
print(pairs(5));
print(new Map<string, number>([[1, 2]]));
print([1, 2].sizes());
print("abc".length);
print([1].length);
print(new BrickColor("nope"));
print(new RaycastParams(1));
const service: Service = part; print(service);
const either: Part | Model = thing; print(either);
const fake: Part = { Name: "x" }; print(fake);
