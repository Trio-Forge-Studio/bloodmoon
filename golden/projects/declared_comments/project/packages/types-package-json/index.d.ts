export interface PackageJson {
	name: string;
	version: string;
	description?: string;
	author?: string | { name: string; email?: string; url?: string };
	keywords?: string[];
	private?: boolean;
}
