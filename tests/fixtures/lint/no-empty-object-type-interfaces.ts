// rules: @typescript-eslint/no-empty-object-type [{ "allowInterfaces": "with-single-extends", "allowObjectTypes": "always" }]
export interface One {}
export interface Two extends One {}
export interface Three extends One, Two {}
export type Four = {};
