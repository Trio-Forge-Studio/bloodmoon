// rules: roblox-ts/no-null, no-void, prefer-const
// unused comments: warn
declare function use(...args: Array<unknown>): number;

 
use(null); // eslint-disable-line
use(null); // eslint-disable-line roblox-ts/no-null
use(undefined);  
use(null); // eslint-disable-line roblox-ts/no-null
use(null); // eslint-disable-line 'roblox-ts/no-null' -- it is known
use(null); // eslint-disable-line "roblox-ts/no-null"
use(1);  
use(1);  
use(1);  
use(1);  
use(1);  
use(1);  
use(null); // eslint-disable-line roblox-ts/no-null
use(1);  
use(null); // eslint-disable-line ,, roblox-ts/no-null,
use(1); // eslint-disable-line other/rule
use(1); // eslint-disable-line other/rule

// eslint-disable-next-line roblox-ts/no-null
use(null);
 
use(1);
/* eslint-disable-next-line
   roblox-ts/no-null -- over
   several lines */
use(null);
 
use(null); // eslint-disable-line roblox-ts/no-null
use(null);   /* eslint-disable-line roblox-ts/no-null */

 
/* eslint-disable roblox-ts/no-null */
use(null);
use(null);  
 
/* eslint-enable roblox-ts/no-null */
 
 

 
use(1);
 
 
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

use(1 + 2);
let a = 1; /* eslint-disable-line prefer-const */  
use(a);
 
