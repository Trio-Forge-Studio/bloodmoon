# Security

Bloodmoon is a prototype with no releases. Fixes go to `main` only.

Bloodmoon reads TypeScript, `tsconfig.json`, Rojo project files and `node_modules`, and
writes Luau and copies files into the output folder. A security problem is, for example:

- a project that makes Bloodmoon read or write files outside the project and its output folder;
- Luau that does something the TypeScript does not say, in a way an attacker could use.

A crash, a hang or wrong output with no such effect is an ordinary bug: open an issue.

## Reporting

Do not open a public issue. Use GitHub's private vulnerability reporting: on the
repository's **Security** tab, choose **Report a vulnerability**. Give the smallest project
that shows the problem, and what it lets someone do.
