// The same with the question and what makes it come out other in files of their own.
export interface Node<T> { value: T; group: Group<T> }
export interface Group<T> { parent: Node<T[]> }
