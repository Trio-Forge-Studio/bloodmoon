/** CollectionService tags. The server and client components of both variants share them. */
export const Tags = {
	Enemy: "Enemy",
	Hazard: "Hazard",
	SpawnPoint: "EnemySpawn",
	Nameplate: "Nameplate",
} as const;

export type TagName = (typeof Tags)[keyof typeof Tags];

/** Attribute that links an enemy's model to its record on the server. */
export const ENEMY_ID_ATTRIBUTE = "EnemyId";
