import { Reflect as Reflect } from "@flamework/core";
import { OnStart, Service } from "@flamework/core";
export class MoonService implements OnStart {
    onStart() {
        print("The moon is up");
    }
    static {
        // (Flamework) MoonService metadata
        Reflect["defineMetadata"](MoonService, "identifier", "guide_service@MoonService");
        Reflect["defineMetadata"](MoonService, "flamework:implements", ["$:flamework@OnStart"]);
    }
}
// (Flamework) MoonService decorators
Reflect["decorate"](MoonService, "$:flamework@Service", Service, []);
