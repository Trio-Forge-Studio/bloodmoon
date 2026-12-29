import { Box, Counter } from "@shared/index";
import { Stage, Side, limits } from "@common";
import { describe } from "./tools/describe";

const counter = new Counter().add(3);
counter.side = Side.Left;
print(describe(counter), new Box("one").open(), Stage.Late, limits.HIGH);
