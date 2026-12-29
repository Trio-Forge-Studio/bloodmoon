// The default of a module is a namespace that is nothing while running.
namespace shapes {
	export interface Round {
		size: number;
	}
}
export const one: shapes.Round = { size: 1 };
export default shapes;
