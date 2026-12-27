declare namespace Parts {
    const one = 1;
    let many: number;
    function get(n: number): string;
    class Inner {
        n: number;
    }
    enum Kind {
        A = 0,
        B = 1
    }
}
export = Parts;
