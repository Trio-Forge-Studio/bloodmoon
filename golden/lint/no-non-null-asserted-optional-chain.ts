// rules: @typescript-eslint/no-non-null-asserted-optional-chain
interface Inner { name: string; next?: Inner; list: Array<Inner>; get(): Inner | undefined }
declare const inner: Inner | undefined;
declare function use(...args: Array<unknown>): number;

use(inner?.name!, inner?.next!, inner?.list[0]!, inner?.get()!, inner?.next?.next!);
use((inner?.name)!, (inner?.get())!, ((inner?.next))!, (inner?.next)!.name, (inner?.next!).name);
use((inner?.next!)!, inner?.next!!, (inner?.next)!!, ((inner?.next)!)!);
use(inner?.next! as Inner, [inner?.["next"]!], inner?.get?.()!);
use(inner?.list.map(one => one?.next!)!);
const { name } = inner?.next!;
export const kept = (inner?.next! ?? inner)?.name;

// The chain goes on, or there is none.
use(inner?.next!.name, inner?.next![`name`], inner?.next!.next!.name, inner?.get!(), inner!.name!, inner!.next!.name);
use((inner?.next ?? inner)!, (inner?.next as Inner)!, name);
