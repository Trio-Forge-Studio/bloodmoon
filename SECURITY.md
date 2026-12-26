# Security

Bloodmoon is a prototype. Fixes go into the next release, not into those that are out.

Bloodmoon runs no code of the project it builds, nor of its packages. What a project names, it
reads and writes, as roblox-ts does:

- It reads the sources, `tsconfig.json` and what that extends, `package.json`, the Rojo project
  files, and the packages in `node_modules`, also those of folders further up and through links.
  Built-in transformers also read `package.json`, `.git`, `.env` and environment variables of
  the place Bloodmoon is started in.
- It writes to the output folder, the `include` folder, `flamework.build` and
  `node_modules/.cache/bloodmoon`. From the output folder it also removes the files that no source
  accounts for.
- `outDir`, `declarationDir`, `includePath` and the paths of Rojo may lead out of the project's
  folder. Read the settings of a project you do not trust before you build it.

A security problem is, for example:

- a project that makes Bloodmoon read, write or remove files that neither its settings nor the
  list above names;
- a value of `.env` or of the environment that ends up anywhere but in the output folder, such as
  in an error or in the cache;
- Luau that does something the TypeScript does not say, in a way an attacker could use.

A crash, a hang or wrong output with no such effect is an ordinary bug: open an issue.

## Reporting

Do not open a public issue. Use GitHub's private vulnerability reporting: on the
repository's **Security** tab, choose **Report a vulnerability**. Give the smallest project
that shows the problem, and what it lets someone do.
