declare const part: Part, players: Players, player: Player;
export const a1 = part.Position, a2 = part.Parent, a3 = part.Material, a5 = part.GetAttributes();
export const b1 = players.GetPlayers(), b2 = player.Character, b3 = part.Touched, b4 = part.FindFirstChild("x"), b5 = part.IsA("BasePart");
export const c1 = game.GetService("Players"), c2 = new Instance("Part"), c3 = game.GetService("Workspace").CurrentCamera;
export const d1 = math.floor(2), d3 = os.time(), d5 = tostring(1), d6 = [1, 2].map(x => `${x}`), d7 = "a".size();
export const e1 = new Map<Player, number>(), e2 = [part], e3 = new CFrame(), e4 = Enum.Material.Plastic, e5 = { part, e: Enum.Material.Plastic };
export function f1(p: Player) { return p.UserId; }
export function f2(p: Player) { return p.Character?.FindFirstChild("Humanoid"); }
export function f3(i: Instance) { return i.GetChildren(); }
export const f4 = (x: number) => new Vector3(x, 0, 0).mul(2);
export const g1 = part.Touched.Connect(() => {}), g2 = part.GetTags(), g3 = string.byte("a"), g5 = "a".gsub("b", "c");
export async function h() { return part; }
export const i1 = [1, 2].find(x => x > 1), i2 = [1, 2].reduce((a, b) => a + b), i3 = [1, 2].reduce((a, b) => a + b, 0);
export class Door { readonly part = part; private open = false; onTouch = part.Touched.Connect(() => {}); size() { return this.part.Size; } }
