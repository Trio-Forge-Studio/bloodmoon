### Before you update

- **`@ts-ignore` and `@ts-expect-error` are taken**, without an option. The Luau follows the types that stand there. `allowCommentDirectives` is
  gone, on the command line and under `rbxts` in `tsconfig.json`: a build with it stops, so take it out. `@ts-nocheck` is refused, also for
  those who had that option. Where a hidden error leaves code that has no Luau, such as a `break` with no
  loop around it, `5 = 1`, or a name that Luau cannot read, the build still stops there.
