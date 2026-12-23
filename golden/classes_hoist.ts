function early() {
	return new Late();
}
class Late {
	twin?: Late;
	static make() {
		return new Late();
	}
	other = () => new Later();
}
export class Later {}
print(early(), Late.make().other());
{
	const f = () => new Inner();
	class Inner {}
	print(f());
}
