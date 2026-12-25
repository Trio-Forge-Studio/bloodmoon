// Counts how often it was loaded, and what it was asked: both start anew for each spec file.
const shared = _G as { loaded?: number };
shared.loaded = (shared.loaded ?? 0) + 1;
export const loaded = shared.loaded;

let asked = 0;
export function ask() {
	return ++asked;
}
