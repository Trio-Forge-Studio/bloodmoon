### Faster

- **A project with `@rbxts/react` takes less time to check.** For each tag, such as `<frame>`, only the properties that your elements write are looked
  up, not all that the class has. In two of our test games a full build does 7 to 10 % less work, in a public project with React about 1.5 % less. What
  it writes is the same.
