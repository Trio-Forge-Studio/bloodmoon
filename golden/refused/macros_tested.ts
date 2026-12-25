interface Own { get(key: string): number; own: string }
declare const maybe: (Map<string, number> & Own) | undefined;
declare const sure: Map<string, number> & Own;
declare const plain: Map<string, number> | undefined;
declare const either: Map<string, number> | (Map<string, number> & Own);
// ---
const a = maybe?.get;
print(maybe!.get !== undefined);
print(sure.get !== undefined);
print(sure?.get !== undefined);
print(plain?.get !== undefined);
print(either.get !== undefined);
