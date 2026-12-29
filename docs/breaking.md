# What breaks, and what to write instead

Every change on `main` for which people have to edit their code, their packages or their settings, and that no release has yet.
[AGENTS.md](../AGENTS.md) has the rule. The guide of the release is written from this list, and the codemod is tried against it.

A row goes in with the pull request that makes the change. "Codemod" says `yes`, `by hand` with what to look for, or `nothing to do`. Say it in bold where
a program goes on building and does something else than before.

| Before | Now | What breaks | Codemod | Fixture |
|---|---|---|---|---|
