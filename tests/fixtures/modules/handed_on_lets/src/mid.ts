// What is imported and exported again reaches the files that ask here.
import step from "./state";
import held from "./once";
import { add, count, name, size } from "./state";

add();
export default count;
add();

export { count, count as other, name, size as length, step, held };
export * from "./more";
