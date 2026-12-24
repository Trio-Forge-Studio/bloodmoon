import { t } from "@rbxts/t";
import { SlotKey } from "../types/ids";

export const isFiniteNumber = (value: unknown): value is number =>
	typeIs(value, "number") && value === value && value !== math.huge && value !== -math.huge;

export const isSlotKey = (value: unknown): value is SlotKey =>
	isFiniteNumber(value) && value >= 0 && math.floor(value) === value;

export const isUnitVector = (value: unknown): value is Vector3 => t.Vector3(value) && math.abs(value.Magnitude - 1) < 0.01;

export const isSmallString = (max: number) => (value: unknown): value is string => typeIs(value, "string") && value.size() <= max;

export function assertNever(value: never, context = "value"): never {
	error(`Unexpected ${context}: ${tostring(value)}`);
}
