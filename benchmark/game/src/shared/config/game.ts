export const GAME = {
	name: "Lanternfall",
	maxPlayers: 8,
	minPlayersToStart: 1,
	intermissionSeconds: 20,
	breatherSeconds: 10,
	resultsSeconds: 12,
	respawnSeconds: 5,
	inventorySize: 60,
	autosaveSeconds: 120,
	maxEnemiesAlive: 80,
	enemyUpdateRate: 1 / 10,
	attackLeniency: 1.25,
	dataVersion: 3,
} as const;

export type GameConstants = typeof GAME;
