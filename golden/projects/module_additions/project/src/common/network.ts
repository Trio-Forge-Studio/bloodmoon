export interface ToServer {}
export interface ToClient { ping: () => void }
export type Names = keyof ToClient;
export const names: Names[] = ["ping", "sync"];
