// The same with the question and what makes it come out other in files of their own.
// known: as for generic_circle
export interface Node<T> { value: T; group: Group<T> }
export interface Group<T> { parent: Node<T[]> }
