// Classes Flamework has nothing to do with, besides naming them.
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
interface Caller<M> {
    _flamework_macro_caller: M;
}
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
interface Later {
    a: number;
}
print(id<Later>("classes_plain@Later" as never));
class Shop {
    public price = 3;
    public owner = id<Shop>("classes_plain@Shop" as never);
    public static kind = id<typeof Shop>("classes_plain@Shop" as never);
    constructor(public name: string) {
        print(id<Later>("classes_plain@Later" as never));
    }
    /** @metadata macro */
    public sell(amount: number, line?: Caller<"line">) {
        print(amount, line);
    }
    public open() {
        this.sell(this.price, 33 as never);
        print(id<this>("classes_plain@Shop" as never));
    }
}
function build() {
    class Inner {
        public size = 1;
    }
    return new Inner().size;
}
class Box<T> {
    constructor(public value: T) { }
}
const shop = new Shop("a");
shop.sell(build(), 50 as never);
print(id<Box<string>>("classes_plain@Box" as never), id<Shop>("classes_plain@Shop" as never), shop.name);
