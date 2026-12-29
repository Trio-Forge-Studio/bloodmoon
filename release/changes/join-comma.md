### Before you update

- **`join()` without a text puts `,` between the entries, as in JavaScript, and no longer `, `:** `[2, 3].join()` is `2,3`. So it is with
  `join(undefined)`, and with `join(separator)` where `separator` is `undefined`. The build says nothing. Where the old text counts, because it is
  shown, saved, compared or split again, write `join(", ")`. Text that your game saved before still has `, ` in it: keep `join(", ")` wherever such
  text is read with `split(", ")` and written again. A package that was compiled before goes on putting `, ` until it is built again.
