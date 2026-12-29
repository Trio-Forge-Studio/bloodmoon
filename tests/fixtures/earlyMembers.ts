// The type of a member of an alias that is still being worked out, of which a part is another one.
declare function make(): Button;
export const pressed = make().hovered();
type Button = Widget<Parts>;
type Parts = { a: 1 } & Events<Hover>;
type Events<T> = { events: T };
type Hover = { hovered: () => boolean };
type Widget<T extends { events: object }> = { id: string } & T["events"];

declare function pick(): Choice;
export const chosen = pick() === "x";
type Choice = Named<Sides>["name"];
type Sides = Left<"x"> | Left<"y">;
type Left<T> = { name: T };
type Named<T extends { name: string }> = { name: T["name"] };
