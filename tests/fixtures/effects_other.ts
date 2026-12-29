declare function n(): number;
declare function s(): string;
declare function b(): boolean;
declare function v0(): void;
interface Opt { a?: number; b?: { c?: string; d?: Array<number | undefined> }; [k: string]: unknown }
declare function opt(): Opt;
declare const o: Opt;
declare const oo: Opt | undefined;
declare const m: { [k: string]: number | undefined };
declare const arr: Array<number | undefined>;
declare let i: number;
declare let j: number;
declare let str: string;
declare const fs: Array<(x: number) => number>;
export function deletes() {
    delete o.a;
    delete o["a"];
    delete o.b!.c;
    delete o.b?.c;
    delete oo?.b?.d?.[i];
    delete opt().a;
    delete m[s()];
    delete m[str += "x"];
    delete arr[i];
    delete arr[i++];
    delete (o.a);
    const a = delete o.a;
    const c = [i, delete m[str], i++];
    const d = delete oo?.b;
    if (delete o.a) print(1);
    void delete o.a;
    const e = delete o.a && delete o.b;
    const f = b() ? delete o.a : delete o.b;
    print(delete o.a, delete arr[i++]);
    for (delete o.a; delete o.a; delete o.b) break;
    return [a, c, d, e, f];
}
export function voids() {
    void 0;
    void i;
    void i++;
    void n();
    void (i = 3);
    void (n(), i++);
    void (b() && n());
    void (b() ? n() : s());
    void (b() ? i++ : (i = 3));
    void oo?.b;
    void [n(), i++];
    void { a: n() };
    void (() => 1);
    const a = void 0;
    const c = void n();
    const d = [i, void i++, i];
    const e = void i === void 0;
    const f = void (void n());
    const g = b() && void n();
    print(void n(), i);
    for (void n(); void n() === undefined; void i++) break;
    return void n();
}
export function commas() {
    i++, j++;
    n(), s();
    (i++, n(), j);
    const a = (i++, i);
    const c = (n(), s(), i);
    const d = (n(), j);
    const e = [i, (i++, i), i];
    const f = (i = 1, j = 2, i + j);
    const g = arr[(i++, i)];
    const h = (i++, o).a;
    const k = (i++, fs)[0](n());
    const l = (b(), b()) ? (i++, 1) : (j++, 2);
    const p = (i++, b()) && (j++, n());
    const q = ((i++, i), (j++, j));
    const r = (b(), n)();
    const t = `${(i++, i)}${(j++, j)}`;
    if ((i++, b())) print(1);
    else if ((j++, b())) print(2);
    while ((i++, i < 3)) j++;
    do j++; while ((i++, i < 3));
    for (i = 0, j = 0; b(), j < 3; i++, j++) print(i);
    for (let x = (i++, 1), y = (j++, x); x < y; x++, y--) print(x);
    switch ((i++, i)) {
        case (j++, 1): print(1);
        case (n(), 2): print(2); break;
        default: i++, j++;
    }
    (o.a = 1), (o.a = 2);
    (b(), o).a = (i++, 2);
    arr[(i++, 0)] = (i++, 3);
    arr[(i++, 0)]! += (i++, 3);
    return i++, j++, i + j;
}
export const arrow = () => (i++, j);
export const arrow2 = () => (i++, void 0);
export const arrow3 = () => void i++;
export const arrow4 = () => (i = 2);
export const arrow5 = () => delete o.a;
export function thrown() { throw (i++, "x"); }
export function mixed() {
    const a = [i++, i += 1, void i++, (i++, i), delete o.a, i];
    const c = n() + i++ + n() + (i = 2) + n();
    const d = fs[i++](i++);
    const e = fs[i](i++) + fs[i++](i);
    const f = o.a! + (o.a = 2) + o.a;
    const g = (i++ || j++) && (i-- || j--);
    const h = i++ > 0 || (j = 1) > 0 || b();
    const k = { x: i++, y: (j++, i), ...o, z: i++ };
    const l = b() || (i++, b()) || b();
    const p = (b() ? i++ : n()) + (b() ? n() : i++);
    const q = n() > 1 && { a: i++ };
    str += (i++, str);
    str = str + (str += "b") + str;
    return [a, c, d, e, f, g, h, k, l, p, q];
}
