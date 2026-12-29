import { $env, $NODE_ENV as STAGE } from "rbxts-transform-env";

const stage = STAGE;
print(STAGE, `in ${STAGE}`, STAGE.size(), [STAGE], (STAGE), STAGE as string, STAGE!);
print(STAGE === "production", "production" !== STAGE, STAGE === "test", STAGE + "production", STAGE === `production`);
print(STAGE === stage, STAGE < "a" ? 1 : 2, !(STAGE === "test"), STAGE === ("production"));
print($env.string("TOKEN"), $env.string("TOKEN")!.size(), $env.number("PORT")!, typeOf($env.boolean("FLAG")));

switch (STAGE) {
	case "production":
		print("yes");
		break;
	case "test":
		if (STAGE === "test") print("never");
		// Stays.
		print("no");
}

while (STAGE === "test") {}
export default STAGE;
