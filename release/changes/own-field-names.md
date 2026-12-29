### Before you update

- `top = speed` in a class no longer reads the parameter `speed` of the constructor, but the variable outside the class. If you count on the
  parameter, set the field in the constructor: `this.top = speed`.

### Fixed

#### Functions and classes

- **The value of a field reads the variable outside the class, not the constructor's parameter of the same name.** `const speed = 42;` and
  `class Car { top = speed; constructor(speed: number) {} }`: `new Car(11).top` was 11, without an error and as with roblox-ts, and is 42 now. So it is
  with `constructor(readonly speed: number)`, and with a variable of the constructor above `super(…)`.
