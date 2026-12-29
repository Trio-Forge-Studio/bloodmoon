### Faster

- **After a save that only changes function bodies, the files that import the file are built again only when its types changed**,
  also where a function says nothing of what it returns. The first such save of a file still builds them, to learn its types.
  In a game of 594 files, a save in a file whose change had 151 others built again takes 0.11 s in watch mode in place of
  0.30 s, and 0.14 s in place of 0.31 s from one build to the next (Windows).
