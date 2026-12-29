declare const React: { createElement: (tag: unknown, props?: object, ...children: Array<unknown>) => { kind: string } };
declare function Frame(props: { text?: string; child?: unknown }): { kind: string };
declare const c: boolean;
// ---
print((<Frame /> as any).kind);
print((<Frame />).kind);
print((<Frame />)!.kind);
print((<Frame /> as { kind: string }).kind);
print((c ? <Frame /> : (<Frame /> as any)).kind);
print(((<Frame /> as unknown) as any)["kind"]);
print(<Frame text= "\x" />); // missed: TypeScript 7.1 takes it
print(<Frame text="\x" />);
print(<Frame child=</* c */Frame /> />);
