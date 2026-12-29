// rules: @typescript-eslint/no-extra-non-null-assertion
interface Inner { name: string; next?: Inner; list: Array<Inner>; get(): Inner | undefined }
declare const inner: Inner | undefined;
declare const make: (() => Inner) | undefined;
declare function use(...args: Array<unknown>): number;

use(inner!!, inner!!!, (inner!)!, inner!!.name, inner ! !);
use(inner!?.name, inner!?.["name"], make!?.(), (inner!)?.name, inner!.next!?.name);
use(inner?.next!!, inner?.next!?.name, (inner!?.next)!);

// The chain ends at the parentheses, or there is one `!`.
use((inner?.next!)!, (inner?.next!)?.name, inner!, inner!.next!.name, inner?.next!.name);
use(inner?.list[inner!.list.size()], use?.(inner!), !!inner, (inner! as Inner)!);
