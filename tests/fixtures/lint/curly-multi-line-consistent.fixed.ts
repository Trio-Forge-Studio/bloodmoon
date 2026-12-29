// rules: curly ["multi-line", "consistent"]
declare const a: boolean;
declare const list: Array<number>;
declare function use(...args: Array<unknown>): number;

if (a) use(1);
if (a) use(1); else use(2);
if (a) { use(1); } else {use(2);}
if (a) use(1); else if (!a) use(2); else use(3);
if (a) {use(1);} else { use(2); }
if (a) { use(1); } else if (!a) { use(2); } else { use(3); }
if (a)
	{use(1);}
else
	{use(2);}
if (a) /* why */ use(1); // there
while (a) ;
if (a)
	// why
	{use(1);}
while (a) use(1);
while (a) { use(1); }
do use(1); while (a);
do { use(1); } while (a);
do use(1)
while (a)
for (;;) use(1);
for (let i = 0; i < 1; i++) for (const x of list) use(x);
for (const x of list) if (a) use(x); else use(2);
for (const x of list) { use(x); }
if (a) while (a) use(1);
if (a) if (a) use(1); else use(2);
if (a) use(1)
else use(2)
if (a) { const x = 1; }
if (a) { function f() { return 1; } }
if (a) { if (a) use(1); } else {use(2);}
if (a) { if (a) use(1); else use(2); } else {use(3);}
if (a) { while (a) if (a) use(1); } else {use(2);}
if (a) { }
if (a){use(1);}else{use(2);}
do{use(1);}while(a);
if (a) { use(1) } else { use(2) }
if (a) { use(1) }
use(2);
if (a) { use(1) } use(3);
if (a) { use(1) }
[1, 2].size();
if (a) { use(1); use(2); }
if (a) {
	use(1);
}
if (a) {
	// why
	use(1);
}
if (a) {
	use(
		1
	);
} else {
	use(2);
}
if (a) { while (a) { use(1); } } else {use(3);}
for (const x of list) { if (a) { use(x); } }
export {};
