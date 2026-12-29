### Before you update

- **A method that is given where a type has a function is now refused**, also by way of a variable or of an instance of a class, and so is a
  function with a parameter where the type has a method. Give a function, `{ Destroy: () => maid.Destroy() }`, or write a method in the type,
  `Destroy(): void`.

### Changed

- **A method that is given where a type has a function is refused, also by way of a variable or of an instance of a class.** With
  `{ Destroy: () => void }` as the type, `Destroy` is called without its object. So a class whose `Destroy` says `this` stopped the game there, or
  did nothing where it asks for `this` first, without an error from the compiler and as with roblox-ts. Written in place, such an object was
  refused already. **Give a function, `{ Destroy: () => maid.Destroy() }`, or write a method in the type, `Destroy(): void`.** The error says it
  with your names. A function with a parameter is refused in the same way where the type has a method: it got the object as its first argument.
  Bloodmoon says nothing where it can't see who calls, as with a type of a package.
