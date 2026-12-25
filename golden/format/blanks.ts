// Blanks beyond ASCII, which JavaScript, TypeScript and Prettier do not all take for the same.
const a = 1; // x 
const b = 2;
/* 
   * x 
 */
f();
/** 
 * x   
 * y
 */ g();
h(); /* x */ 
i();
type M = { 
[K in T]: string };
f(a, /* x */ b, // y 
c);
foo(/* a */ /* b */ x);
a; 
 
 b;
// prettier-ignore 
a  =  1;
const a = 1; //​x​
const b = 2;
/**​
​* x​  
 * y
​*/ g();
foo(/* a */​/* b */​x);
// prettier-ignore​
a  =  1;
const a = 1; //﻿x﻿
const b = 2;
/*﻿
﻿﻿ * x﻿
﻿*/
f();
/**﻿
﻿* x﻿  
 * y
﻿*/ g();
h();﻿/* x */﻿
i();
type M = {﻿
[K in T]: string };
f(a,﻿/* x */﻿b,﻿// y﻿
c);
foo(/* a */﻿/* b */﻿x);
a;﻿
﻿
﻿b;
// prettier-ignore﻿
a  =  1;
const a = 1; // x 
const b = 2;
/* 
   * x 
 */
f();
/** 
 * x   
 * y
 */ g();
h(); /* x */ 
i();
type M = { 
[K in T]: string };
f(a, /* x */ b, // y 
c);
foo(/* a */ /* b */ x);
a; 
 
 b;
// prettier-ignore 
a  =  1;
const a = 1; // x 
const b = 2;
/* 
   * x 
 */
f();
/** 
 * x   
 * y
 */ g();
h(); /* x */ 
i();
type M = { 
[K in T]: string };
f(a, /* x */ b, // y 
c);
foo(/* a */ /* b */ x);
a; 
 
 b;
// prettier-ignore 
a  =  1;
const a = 1; //x
const b = 2;
/**
* x  
 * y
*/ g();
foo(/* a *//* b */x);
// prettier-ignore
a  =  1;
