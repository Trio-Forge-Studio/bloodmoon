// Writes to a component's attributes, which its library must hear of.
declare class BaseComponent<A = {}, I extends Instance = Instance> {
	/** @metadata intrinsic-component-attributes */
	attributes: A;
	/** @metadata intrinsic-component-instance */
	instance: I;
	[setter: symbol]: (key: unknown, value: unknown, postfix?: boolean) => never;
}
interface Attributes {
	health: number;
	team?: string;
	on: boolean;
}

class Enemy extends BaseComponent<Attributes> {
	public other = { health: 1 };

	public act(more: Enemy, yes: boolean) {
		this.attributes.health = 10;
		this.attributes.health += 5;
		this.attributes.health -= 2 - 1;
		this.attributes.health *= 2 + 1;
		this.attributes.health *= 2 * 3;
		this.attributes.health /= 2 * 3;
		this.attributes.health += 2 * 3;
		this.attributes.health **= 2;
		this.attributes.health += yes ? 1 : 2;
		this.attributes.health |= 1 + 2;
		this.attributes.health %= -1;
		this.attributes.health += (1);
		this.attributes.health <<= 2 as number;
		this.attributes.on ||= yes && !yes;
		this.attributes.on &&= yes || !yes;
		this.attributes.team ??= yes ? "a" : "b";
		this.attributes.health++;
		++this.attributes.health;
		print(this.attributes.health--, -this.attributes.health, --this.attributes.health);
		this.attributes["team"] = "red";
		more.attributes.health = more.attributes.health = 3;
		this.other.health = 4;
		this.other.health++;
		(this.attributes.health) = 5;
		if ((this.attributes.on = yes)) print((this.attributes.health += 1) + 1);
	}
}
new Enemy().act(new Enemy(), true);
