export class Shape {
	a = 1;
}
export interface Size {
	w: number;
}
export const make = () => new Shape();
export const size = (): Size => ({ w: 1 });
export default class Other {
	o = 1;
}
export const other = () => new Other();
