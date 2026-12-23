export class First {
	x = 1;
}
class Second extends First {
	static make() {
		return new Second();
	}
}
export { Second as Renamed };
export default class Third {
	other = new First();
}
export abstract class Base {}
export const make = () => new Third();
