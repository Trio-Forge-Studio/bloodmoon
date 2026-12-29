interface Options { score: number }
export function copy(value: Options | Map<string, number>) {
    return { ...value };
}
