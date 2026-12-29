// A type that has the name of a global: the file hands on the type, not the global.
type print = { size: number };
const one: print = { size: 1 };
print(one.size);
export default print;
