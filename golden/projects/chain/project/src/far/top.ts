import { mid, name, pick } from "../mid";

const sum = mid.more + mid.amount;
print(sum, mid.tag + sum, mid.list.size(), pick(mid) + name);
if (mid.amount) print("some");
if (mid.tag) print("named");
