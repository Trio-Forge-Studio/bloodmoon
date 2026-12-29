export type Task = () => void;
declare class Maid {
	constructor();
	give(task: Task): void;
}
export default Maid;
