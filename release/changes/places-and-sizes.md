### New

- **`bloodmoon test` knows where the objects of an interface are and how large**: `AbsolutePosition`, `AbsoluteSize`, `AbsoluteContentSize`,
  `AbsoluteCanvasSize`, `TextBounds`, `TextFits`, `TextService:GetTextSize` and their signals, with lists, grids, paddings, constraints and automatic
  sizes, as Studio measured them. What it can't know, as a text in Builder Sans, raises an error that says why. Before, all of them raised.
