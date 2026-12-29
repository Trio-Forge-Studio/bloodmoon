// What roblox-ts gets wrong: `import a = T.A` where `T` holds only types, which it makes no table for.
namespace Types {
	export type Id = number;
}
import Id = Types.Id;
print("loaded");
export const id: Id = 1;
