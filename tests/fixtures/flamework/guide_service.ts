import { OnStart, Service } from "@flamework/core";

@Service()
export class MoonService implements OnStart {
	onStart() {
		print("The moon is up");
	}
}
