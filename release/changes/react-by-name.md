### Faster

- **A project with `@rbxts/react` takes less time to check.** For each tag, such as `<frame>`, only the properties that your elements write are looked
  up, not all that the class has. In our three test games, all with React, a full build does 3 to 7 % less work. What it writes is the same.
