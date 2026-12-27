// What a class and an interface of its name both declare is what the first of them says: a method here.
interface Button {
	press(times: number): void;
	size?: number;
}
class Button {
	press = (times: number): void => {};
	size?: number;
}
interface Slider {
	at: number;
}
class Slider {
	constructor(public at: number) {}
}
export function press(button: Button) {
	button.press(2);
	print(button.size);
}
print(new Slider(3).at);
