// Where to report a weakness, for those who look for it here: https://www.rfc-editor.org/rfc/rfc9116
import type { APIRoute } from "astro";
import { repo } from "../../lib/site";

export const GET: APIRoute = ({ site }) => {
	// It has to run out within a year, and each build makes it anew.
	const expires = new Date(Date.now() + 360 * 24 * 60 * 60 * 1000).toISOString();
	const text = `Contact: ${repo}/security/advisories/new
Expires: ${expires}
Preferred-Languages: en
Canonical: ${new URL("/.well-known/security.txt", site).href}
Policy: ${repo}/blob/main/SECURITY.md
`;
	return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
