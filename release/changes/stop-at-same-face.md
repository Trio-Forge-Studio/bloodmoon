### Faster

- **After a save that only changes function bodies, the files that import the file are built again only when its types changed**,
  also where a function says nothing of what it returns. The first such save of a file still builds them, to learn its types.
