export default class Box<T extends defined> {
    private readonly value;
    constructor(value: T);
    open(): T;
}
