export const SECOND = 1;
export const MINUTE = 60;
export const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

export function now() {
	return os.time();
}

/** Which day since the epoch a moment falls on, in UTC. */
export function dayIndex(at = os.time()) {
	return math.floor(at / DAY);
}

export function weekIndex(at = os.time()) {
	// The epoch was a Thursday; weeks here start on Monday.
	return math.floor((at + 3 * DAY) / (7 * DAY));
}

export function secondsUntilNextDay(at = os.time()) {
	return (dayIndex(at) + 1) * DAY - at;
}

export function isSameDay(a: number, b: number) {
	return dayIndex(a) === dayIndex(b);
}
