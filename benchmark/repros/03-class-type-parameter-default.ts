// A class type parameter with a default may be left out.
declare class Signal<F extends (...args: any) => any = () => void, Generic extends boolean = false> {
	Connect(callback: F): RBXScriptConnection;
	Fire(...args: Parameters<F>): void;
}

const changed = new Signal<(value: number) => void>();
changed.Connect((value) => print(value + 1));
