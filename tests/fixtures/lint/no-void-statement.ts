// rules: no-void [{ "allowAsStatement": true }]
declare function use(...args: Array<unknown>): number;

void use(1);
(void use(1));
void 0;
use(void 0, void (0), () => void use(1));
if (void 0) use(1);
use(1), void use(2);
void void 0;
const f = (): void => undefined;
use(f as () => void);
export {};
