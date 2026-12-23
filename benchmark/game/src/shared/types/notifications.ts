export type NotificationTone = "info" | "success" | "warning" | "error" | "reward";

export interface Notification {
	readonly id: number;
	readonly tone: NotificationTone;
	readonly title: string;
	readonly body?: string;
	readonly icon?: string;
	readonly duration: number;
}
