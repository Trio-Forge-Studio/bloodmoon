export const THEME = {
	font: Font.fromEnum(Enum.Font.GothamMedium),
	fontBold: Font.fromEnum(Enum.Font.GothamBold),
	background: Color3.fromRGB(18, 16, 24),
	surface: Color3.fromRGB(32, 29, 42),
	surfaceRaised: Color3.fromRGB(46, 42, 60),
	border: Color3.fromRGB(70, 64, 92),
	text: Color3.fromRGB(240, 236, 250),
	textMuted: Color3.fromRGB(160, 152, 182),
	accent: Color3.fromRGB(255, 176, 64),
	danger: Color3.fromRGB(232, 72, 72),
	success: Color3.fromRGB(96, 200, 120),
	coins: Color3.fromRGB(255, 210, 80),
	gems: Color3.fromRGB(120, 210, 255),
	radius: new UDim(0, 8),
	padding: 8,
	textSize: { small: 14, body: 16, title: 22, huge: 40 },
} as const;

export type ThemeColor = { [K in keyof typeof THEME]: (typeof THEME)[K] extends Color3 ? K : never }[keyof typeof THEME];

export function px(x: number, y: number) {
	return UDim2.fromOffset(x, y);
}

export function scale(x: number, y: number) {
	return UDim2.fromScale(x, y);
}
