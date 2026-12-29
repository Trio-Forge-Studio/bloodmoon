// Places whose setter takes something else than their getter gives.
interface Volume {
	get level(): number;
	set level(value: number | string);
	name: string;
}
declare class Dial<T> {
	get at(): T;
	set at(value: T | undefined);
	static get count(): number;
	static set count(value: string);
}
declare const volume: Volume;
declare const dial: Dial<number>;
declare const either: Volume | { level: boolean };
declare const both: Volume & { extra: number };
declare const key: "level" | "name";
declare const list: Volume[];

volume.level = "loud";
const now: number = volume.level;
volume.level++;
volume.level = 1;
volume.level += 1;
volume["level"] = "quiet";
volume[key] = "same";
dial.at = undefined;
print(dial.at + 1, now);
Dial.count = "none";
print(Dial.count + 1);
either.level = "loud";
either.level = true;
both.level = "loud";
list[0].level = "loud";
[volume.level] = ["a"];
({ level: volume.level } = { level: "b" });
for (const v of list) v.level = "c";

const copy = { ...volume };
copy.level = 1;
const part: Partial<Volume> = {};
part.level = 1;
const plain: { level: number } = volume;
plain.level = 2;

function louder<T extends Volume>(v: T) {
	v.level = "louder";
	return v.level + 1;
}
print(louder(volume));
