import { BaseComponent, Component } from "@flamework/components";
import { UiController } from "../controllers/ui";
@Component({ tag: "Button", ancestorWhitelist: [game] })
export class Button extends BaseComponent<{}, TextButton> { constructor(private ui: UiController) { super(); } }
