# emitt

A lightweight, zero-dependency, type-safe event emitter for JavaScript and TypeScript.

- **Zero dependencies**
- **Simple API** — `on`, `off`, `once`, `emit`, and a few helpers
- **Fully type-safe** — define an event map and get correct argument types for every event
- **Small** — minimal footprint when minified and gzipped

## Installation

```bash
npm install emitt
```

## Quick start

```javascript
import { createEmitt } from "emitt";

const bus = createEmitt();

bus.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

bus.emit("greet", "World");
// Hello, World!
```

## TypeScript: type-safe events

Define an event map so event names and listener arguments are type-checked:

```typescript
import Emitt, { createEmitt, type EventMap } from "emitt";

// Event map: keys are event names, values are argument lists (tuples).
type AppEvents = {
  ready: [];
  message: [text: string];
  login: [userId: number, username: string];
  data: [id: number, payload: { value: string }];
};

const bus = createEmitt<AppEvents>();

// ✅ Correct: "message" expects one string.
bus.on("message", (text) => {
  console.log(text); // text is string
});

// ✅ Correct: "login" expects number and string.
bus.on("login", (userId, username) => {
  console.log(userId, username);
});

// ✅ Correct: "ready" has no arguments.
bus.on("ready", () => {
  console.log("ready");
});

// ❌ Type error: wrong number or type of arguments.
// bus.emit("message", 123);
// bus.emit("login", "oops");
```

## API

### `createEmitt<E>()` / `new Emitt<E>()`

Create an emitter. Use the generic `E` (extends `EventMap`) for type-safe event names and payloads.

```typescript
import Emitt, { createEmitt } from "emitt";

const bus1 = createEmitt();
const bus2 = new Emitt();
```

### `.on(event, listener)`

Subscribe to an event. Returns the emitter for chaining.

```typescript
const handler = (msg: string) => console.log(msg);
bus.on("message", handler);

bus.on("start", () => console.log("start")).on("end", () => console.log("end"));
```

### `.once(event, listener)`

Subscribe to an event and run the listener only the first time the event is emitted. Automatically unsubscribes after one call.

```typescript
bus.once("init", () => {
  console.log("initialized once");
});
bus.emit("init");
bus.emit("init"); // listener no longer runs
```

### `.off(event, listener)`

Unsubscribe a specific listener from an event. Returns the emitter for chaining.

```typescript
const handler = (x: number) => console.log(x);
bus.on("tick", handler);
bus.off("tick", handler);
```

### `.emit(event, ...args)`

Emit an event with optional arguments. Returns `true` if any listener was called, otherwise `false`.

```typescript
bus.emit("ready");
bus.emit("message", "hello");
bus.emit("data", 1, { value: "x" });
```

### `.removeAll(event?)`

Remove listeners: for a given event name, or all events if no argument is passed. Returns the emitter for chaining.

```typescript
bus.removeAll("message");
bus.removeAll(); // clear every event
```

### `.listenerCount(event)`

Return the number of listeners registered for an event.

```typescript
bus.on("ping", () => {});
bus.on("ping", () => {});
console.log(bus.listenerCount("ping")); // 2
```

### `.listeners(event)`

Return a copy of the listener array for an event.

```typescript
const fn = () => {};
bus.on("test", fn);
console.log(bus.listeners("test")); // [fn]
```

### `.eventNames()`

Return an array of event names that have at least one listener.

```typescript
bus.on("a", () => {});
bus.on("b", () => {});
console.log(bus.eventNames()); // ["a", "b"]
```

## Examples

### Typed event map

```typescript
type GameEvents = {
  score: [points: number];
  gameOver: [finalScore: number, reason: string];
};

const gameBus = createEmitt<GameEvents>();

gameBus.on("score", (points) => {
  console.log(`+${points} points`);
});

gameBus.on("gameOver", (finalScore, reason) => {
  console.log(`Game over: ${finalScore} (${reason})`);
});

gameBus.emit("score", 10);
gameBus.emit("gameOver", 100, "time up");
```

### One-off setup with `once`

```typescript
const api = createEmitt<{ loaded: [data: string] }>();

api.once("loaded", (data) => {
  console.log("Data loaded:", data);
});

api.emit("loaded", "payload");
api.emit("loaded", "ignored"); // listener already removed
```

### Unsubscribe by reference

```typescript
function onMessage(text: string) {
  console.log(text);
}

bus.on("message", onMessage);
bus.emit("message", "hello");

bus.off("message", onMessage);
bus.emit("message", "silent"); // no output
```

### Inspect and clear

```typescript
bus.on("a", () => {});
bus.on("a", () => {});
bus.on("b", () => {});

console.log(bus.eventNames());       // ["a", "b"]
console.log(bus.listenerCount("a")); // 2

bus.removeAll("a");
console.log(bus.listenerCount("a")); // 0
console.log(bus.eventNames());       // ["b"]

bus.removeAll();
console.log(bus.eventNames());       // []
```

### Chaining

All mutating methods return the emitter, so you can chain:

```typescript
createEmitt<MyEvents>()
  .on("start", () => console.log("start"))
  .on("tick", (n) => console.log(n))
  .once("done", () => console.log("done"))
  .emit("start")
  .emit("tick", 1)
  .emit("tick", 2)
  .emit("done");
```

## EventMap type

An event map is a type where keys are event names and values are tuples of the arguments passed to listeners and to `emit`:

```typescript
type EventMap = Record<PropertyKey, unknown[]>;
```

Example:

```typescript
type MyEvents = {
  noArgs: [];
  oneArg: [value: number];
  twoArgs: [a: string, b: boolean];
};
```

Use it as the generic when creating the emitter: `createEmitt<MyEvents>()` or `new Emitt<MyEvents>()`.

## License

ISC
