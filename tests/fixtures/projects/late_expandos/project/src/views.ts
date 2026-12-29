import only, { KEYS, Kind, mark, NAME, PLACE } from "./keys";
import * as keys from "./keys";

export function View(props: { size: number }) {
	return `${View[NAME]} ${props.size}`;
}
View[NAME] = "View";
View[PLACE] = 1;
View[KEYS.deep] = true;
View[Kind.Big] = "big";
View[only] = 1;

export const Arrow = () => Arrow[NAME];
Arrow[keys.NAME] = "Arrow";
Arrow[mark] = 1;
Arrow[keys.Kind.Small] = 2;
