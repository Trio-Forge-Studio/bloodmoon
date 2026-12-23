import { subscribe } from "@rbxts/charm";
import { enemies } from "../store/round";
import { getEnemy } from "../../shared/config/enemies";
import { EnemySnapshot } from "../../shared/types/enemies";

/** A bar over an enemy's head that follows its health in the round store. */
export class EnemyHealthBillboard {
	private readonly gui: BillboardGui;
	private readonly fill: Frame;
	private readonly label: TextLabel;
	private readonly unsubscribe: () => void;

	constructor(
		private readonly model: Model,
		private readonly enemyId: () => number | undefined,
	) {
		this.gui = new Instance("BillboardGui");
		this.gui.Name = "HealthBar";
		this.gui.Size = UDim2.fromOffset(90, 22);
		this.gui.StudsOffset = new Vector3(0, 3.5, 0);
		this.gui.AlwaysOnTop = true;
		this.gui.MaxDistance = 120;

		const back = new Instance("Frame");
		back.BackgroundColor3 = Color3.fromRGB(20, 18, 26);
		back.BorderSizePixel = 0;
		back.Size = new UDim2(1, 0, 0, 8);
		back.Position = UDim2.fromScale(0, 1);
		back.AnchorPoint = new Vector2(0, 1);
		back.Parent = this.gui;

		this.fill = new Instance("Frame");
		this.fill.BackgroundColor3 = Color3.fromRGB(232, 72, 72);
		this.fill.BorderSizePixel = 0;
		this.fill.Size = UDim2.fromScale(1, 1);
		this.fill.Parent = back;

		this.label = new Instance("TextLabel");
		this.label.BackgroundTransparency = 1;
		this.label.Size = new UDim2(1, 0, 0, 14);
		this.label.TextColor3 = new Color3(1, 1, 1);
		this.label.TextStrokeTransparency = 0.4;
		this.label.TextSize = 12;
		this.label.Text = "";
		this.label.Parent = this.gui;

		this.gui.Adornee = model.PrimaryPart ?? model.FindFirstChildWhichIsA("BasePart");
		this.gui.Parent = model;
		this.unsubscribe = subscribe(enemies, (list) => this.refresh(list));
		this.refresh(enemies());
	}

	private refresh(list: ReadonlyArray<EnemySnapshot>) {
		const id = this.enemyId();
		const snapshot = id !== undefined ? list.find((enemy) => enemy.id === id) : undefined;
		if (!snapshot) {
			this.gui.Enabled = false;
			return;
		}
		this.gui.Enabled = true;
		this.fill.Size = UDim2.fromScale(math.clamp(snapshot.health / snapshot.maxHealth, 0, 1), 1);
		this.label.Text = getEnemy(snapshot.kind)?.name ?? this.model.Name;
	}

	destroy() {
		this.unsubscribe();
		this.gui.Destroy();
	}
}
