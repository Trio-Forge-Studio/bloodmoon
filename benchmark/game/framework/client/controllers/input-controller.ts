import { Controller, OnStart } from "@flamework/core";
import { ContextActionService, UserInputService } from "@rbxts/services";
import Signal from "@rbxts/goodsignal";
import { inputMode } from "../store/ui";

export type Action =
	| "attack"
	| "ability"
	| "dash"
	| "useQuickItem"
	| "toggleInventory"
	| "toggleShop"
	| "toggleQuests"
	| "toggleSettings"
	| "toggleLeaderboard"
	| "toggleCodex"
	| "closeScreen";

export const DEFAULT_BINDINGS: { readonly [A in Action]: ReadonlyArray<Enum.KeyCode | Enum.UserInputType> } = {
	attack: [Enum.UserInputType.MouseButton1, Enum.KeyCode.ButtonR2],
	ability: [Enum.KeyCode.Q, Enum.KeyCode.ButtonL2],
	dash: [Enum.KeyCode.LeftShift, Enum.KeyCode.ButtonB],
	useQuickItem: [Enum.KeyCode.E, Enum.KeyCode.ButtonY],
	toggleInventory: [Enum.KeyCode.Tab, Enum.KeyCode.ButtonSelect],
	toggleShop: [Enum.KeyCode.B],
	toggleQuests: [Enum.KeyCode.J],
	toggleSettings: [Enum.KeyCode.O],
	toggleLeaderboard: [Enum.KeyCode.L],
	toggleCodex: [Enum.KeyCode.K],
	closeScreen: [Enum.KeyCode.Escape, Enum.KeyCode.ButtonStart],
};

/** Turns keys, buttons and taps into named actions that other controllers listen to. */
@Controller()
export class InputController implements OnStart {
	private readonly signals = new Map<Action, Signal<(state: Enum.UserInputState) => void>>();
	private readonly bindings = new Map<Action, ReadonlyArray<Enum.KeyCode | Enum.UserInputType>>();
	private enabled = true;

	onStart() {
		for (const [action, inputs] of pairs(DEFAULT_BINDINGS)) this.bind(action, inputs);
		UserInputService.LastInputTypeChanged.Connect((kind) => inputMode(this.modeOf(kind)));
		inputMode(this.modeOf(UserInputService.GetLastInputType()));
	}

	/** Calls `listener` when `action` begins. */
	onAction(action: Action, listener: () => void) {
		return this.signalOf(action).Connect((state) => {
			if (state === Enum.UserInputState.Begin && this.enabled) listener();
		});
	}

	/** Calls `listener` on every change of `action`'s input, ends included. */
	onActionState(action: Action, listener: (state: Enum.UserInputState) => void) {
		return this.signalOf(action).Connect(listener);
	}

	rebind(action: Action, inputs: ReadonlyArray<Enum.KeyCode | Enum.UserInputType>) {
		ContextActionService.UnbindAction(action);
		this.bind(action, inputs);
	}

	setEnabled(enabled: boolean) {
		this.enabled = enabled;
	}

	bindingsOf(action: Action) {
		return this.bindings.get(action) ?? [];
	}

	private bind(action: Action, inputs: ReadonlyArray<Enum.KeyCode | Enum.UserInputType>) {
		this.bindings.set(action, inputs);
		ContextActionService.BindAction(
			action,
			(_, state) => {
				this.signalOf(action).Fire(state);
				return Enum.ContextActionResult.Pass;
			},
			false,
			...inputs,
		);
	}

	private signalOf(action: Action) {
		let signal = this.signals.get(action);
		if (!signal) {
			signal = new Signal();
			this.signals.set(action, signal);
		}
		return signal;
	}

	private modeOf(kind: Enum.UserInputType): "keyboard" | "gamepad" | "touch" {
		if (kind === Enum.UserInputType.Touch) return "touch";
		if (kind.Name.sub(1, 7) === "Gamepad") return "gamepad";
		return "keyboard";
	}
}
