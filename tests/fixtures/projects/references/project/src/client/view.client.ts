import { START } from "@common";
import * as shared from "../../shared/src";

const boxes = new Array<shared.Box<number>>();
boxes.push(new shared.Box(START));
print(boxes.size());
