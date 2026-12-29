export {};
declare function id<T>(x: T): T;
declare function also<T>(x: T): T[];
const s = also<string>, n = id<number>, b = id<boolean>, o = id<string>;
const pick = math.random() > 0.5 ? s : math.random() > 0.5 ? o : math.random() > 0.5 ? b : n;
type Way = (typeof id<string>) | (typeof id<number>) | (typeof also<boolean>);
declare const way: Way;
print(pick, way);
