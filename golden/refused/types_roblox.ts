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
