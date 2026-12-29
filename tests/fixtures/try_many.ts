// More `try`s in one list than Luau has room for variables: each ends with its own.
const said = new Array<string>();
function many(way: number) {
	try { if (way === 1) return 1; if (way === -1) throw [1]; } catch (e) { said.push(`${(e as number[])[0]}`); }
	try { if (way === 2) return 2; if (way === -2) throw [2]; } finally { said.push("2"); }
	try { if (way === 3) throw [3]; } catch {}
	try { if (way === 4) return 4; if (way === -4) throw [4]; } catch (e) { said.push(`${(e as number[])[0]}`); }
	try { if (way === 5) return 5; if (way === -5) throw [5]; } finally { said.push("5"); }
	try { if (way === 6) throw [6]; } catch {}
	try { if (way === 7) return 7; if (way === -7) throw [7]; } catch (e) { said.push(`${(e as number[])[0]}`); }
	try { if (way === 8) return 8; if (way === -8) throw [8]; } finally { said.push("8"); }
	try { if (way === 9) throw [9]; } catch {}
	try { if (way === 10) return 10; if (way === -10) throw [10]; } catch (e) { said.push(`${(e as number[])[0]}`); }
	try { if (way === 11) return 11; if (way === -11) throw [11]; } finally { said.push("11"); }
	try { if (way === 12) throw [12]; } catch {}
	try { if (way === 13) return 13; if (way === -13) throw [13]; } catch (e) { said.push(`${(e as number[])[0]}`); }
	try { if (way === 14) return 14; if (way === -14) throw [14]; } finally { said.push("14"); }
	try { if (way === 15) throw [15]; } catch {}
	try { if (way === 16) return 16; if (way === -16) throw [16]; } catch (e) { said.push(`${(e as number[])[0]}`); }
	try { if (way === 17) return 17; if (way === -17) throw [17]; } finally { said.push("17"); }
	try { if (way === 18) throw [18]; } catch {}
	try { if (way === 19) return 19; if (way === -19) throw [19]; } catch (e) { said.push(`${(e as number[])[0]}`); }
	try { if (way === 20) return 20; if (way === -20) throw [20]; } finally { said.push("20"); }
	try { if (way === 21) throw [21]; } catch {}
	try { if (way === 22) return 22; if (way === -22) throw [22]; } catch (e) { said.push(`${(e as number[])[0]}`); }
	return 0;
}
export function all() {
	const got = new Array<string>();
	for (let way = -22; way <= 22; way++) {
		said.clear();
		try {
			got.push(`${many(way)}`);
		} catch (e) {
			got.push(`thrown ${(e as number[])[0]}`);
		}
		got.push(said.join(" "));
	}
	return got.join(", ");
}
