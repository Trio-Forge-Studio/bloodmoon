// rules: no-void
// unused comments: warn
// fixes differ: without the line break in the comment the function returns something
export function f(): unknown {
	return /* eslint-disable
	no-void */ 1;
}
