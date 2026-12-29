// rules: roblox-ts/no-null, no-void, prefer-const
// unused comments: warn
declare function use(...args: Array<unknown>): number;

/* eslint-enable no-void */
use(null); // eslint-disable-line
use(null); // eslint-disable-line roblox-ts/no-null
use(null); // eslint-disable-line no-void
use(null); // eslint-disable-line no-void, roblox-ts/no-null, prefer-const
use(null); // eslint-disable-line no-void , 'roblox-ts/no-null' -- it is known
use(null); // eslint-disable-line "roblox-ts/no-null" , no-void
use(1); // eslint-disable-line
use(1); // eslint-disable-line -- why
use(1); // eslint-disable-line no-void
use(1); // eslint-disable-line no-void, prefer-const -- why
use(1); // eslint-disable-line no-void, prefer-const, roblox-ts/no-null
use(1); // eslint-disable-line no-void, no-void
use(null); // eslint-disable-line no-void, roblox-ts/no-null, no-void
use(1); // eslint-disable-line , no-void,, prefer-const,
use(null); // eslint-disable-line , no-void,, roblox-ts/no-null,
use(1); // eslint-disable-line other/rule, no-void
use(1); // eslint-disable-line other/rule

// eslint-disable-next-line roblox-ts/no-null
use(null);
// eslint-disable-next-line no-void
use(1);
/* eslint-disable-next-line
   no-void,
   roblox-ts/no-null -- over
   several lines */
use(null);
// eslint-disable-next-line roblox-ts/no-null
use(null); // eslint-disable-line roblox-ts/no-null
use(null); /* eslint-disable-line no-void */ /* eslint-disable-line roblox-ts/no-null */

/* eslint-disable roblox-ts/no-null */
/* eslint-disable roblox-ts/no-null */
use(null);
use(null); // eslint-disable-line roblox-ts/no-null
/* eslint-enable no-void */
/* eslint-enable roblox-ts/no-null */
/* eslint-enable roblox-ts/no-null */
/* eslint-enable */

/* eslint-disable no-void, prefer-const */
use(1);
/* eslint-enable no-void, roblox-ts/no-null */
/* eslint-enable */
use(2);

/* eslint-disable */
use(null);
/* eslint-enable no-void */
/* eslint-enable roblox-ts/no-null, prefer-const */
/* eslint-disable-line
*/ use(1);
/* eslint-disable */
/* eslint-disable-line
*/ use(1);
/* eslint-enable */

use(1/* eslint-disable-line no-void */+ 2);
let a = 1; /* eslint-disable-line prefer-const */ /* eslint-disable-line no-void */
use(a);
/* eslint-disable no-void */
