# The trial in Studio

`node tests/reference/rojo/studio-trial.mjs PROGRAM` on Windows or macOS, with a `bloodmoon` for that system. It needs Node 24, npm, Git, 4 GB of
free memory and about 25 minutes with somebody beside it. `node tests/reference/rojo/setup.mjs` before it, at any time, saves a download. The
script makes and measures everything; this is what the person does, each when the terminal asks for it.

1. Close every Roblox Studio, `rojo serve` and `bloodmoon serve`. Run the command.
2. Studio opens an empty place. Should it ask whether the plugins Bloodmoon and BloodmoonTrial may do something, allow it. Studio 0.751 asks nothing.
3. When Bloodmoon asks about the project `bloodmoon-trial`: 1 instance is to be removed. Say yes.
4. Compare the 3D view with what the terminal says should be there, and press Enter there, or type what is wrong.
5. In the script `hello`, which has been opened, type `-- mine` at the very end.
6. Click into the empty 3D view and press Ctrl+Z once (Cmd+Z on a Mac). Bloodmoon's window says that something was taken back: press
   Disconnect there, then Connect. A little later Ctrl+Z once more.
7. Press F5 and wait until the game runs, press Enter in the terminal, and when it says so stop the game with Shift+F5.
8. Studio is closed and opened again. If it offers to recover a file, refuse. When Bloodmoon asks again, say yes.
9. The same for the large project, `lanternfall`.
10. Only if Rojo's own plugin is installed: choose Connect in it, and accept, each of the three times that the terminal asks for it.
11. Send `studio-trial-result.md`. It names your system and your version of Studio, but not you or your folders.

`--only edits,hand` does these parts alone, and `--minutes 15` ends it after that time: the top of the script says more.
`node tests/reference/rojo/studio-place.mjs FILE.rbxl --name NAME --play 1` plays a place and saves what it prints between two marks, without a click.
