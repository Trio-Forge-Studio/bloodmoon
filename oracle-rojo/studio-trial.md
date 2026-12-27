# The trial in Studio

`node oracle-rojo/studio-trial.mjs PROGRAM` on Windows or macOS, with a `bloodmoon` for that system. It needs Node 24, npm, Git, about
4 GB of free memory and half an hour with somebody beside it. The script makes and measures everything; this is what the person does.
Before each, it says in the terminal that it is time, and it goes on by itself.

1. Stop every `rojo serve` and `bloodmoon serve`. Studio windows that are open already may stay open: do nothing in them.
2. Run the command. Studio opens an empty place. Allow both plugins, Bloodmoon and BloodmoonTrial, all that Studio asks for them.
3. When Bloodmoon asks about the project `bloodmoon-trial`: 1 instance is to be removed. Say yes.
4. Compare the 3D view with what the terminal says should be there, and press Enter there, or type what is wrong.
5. In the script `hello`, which has been opened, type `-- mine` at the very end.
6. Click into the empty 3D view and press Ctrl+Z once (Cmd+Z on a Mac).
7. Press F5 and wait until the game runs, press Enter in the terminal, and when it says so stop the game with Shift+F5. A little
   later comes one more Ctrl+Z, as before.
8. Studio is closed and opened again. If it offers to recover a file, refuse. When Bloodmoon asks again, say yes.
9. The same for the large project, `lanternfall`.
10. Only if Rojo's own plugin is installed: choose Connect in it, and accept, each of the three times that the terminal asks for it.
11. Send `studio-trial-result.md`. It names your system and your version of Studio, but not you or your folders.
12. In Studio's plugin manager, take back what was allowed to BloodmoonTrial. That is all the script cannot put back.
