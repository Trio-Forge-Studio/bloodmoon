// rules: @typescript-eslint/no-empty-object-type [{ "allowInterfaces": "always" }]
export interface One {}
export interface Two extends One {}
export type Four = {};
