# PN-Counter (Positive-Negative Counter)

## What is it?

A **PN-Counter** is a state-based CRDT that supports both **increments** and **decrements**. While a G-Counter can only go up, a PN-Counter allows for a full range of integer values.

## How it works

The "trick" to building a PN-Counter is to use two G-Counters internally:

1. One for all the **increments** (Positive).
2. One for all the **decrements** (Negative).

- **State**: Two G-Counters, `P` and `N`.
- **Query (Value)**: `value = P.value - N.value`.
- **Increment**: Increment our position in the `P` G-Counter.
- **Decrement**: Increment our position in the `N` G-Counter. (Note: $N$ still only "grows", but its total is subtracted).
- **Merge**: Merge the positive G-Counters together and the negative G-Counters together.

## Why two G-Counters?

Since a G-Counter is already commutative, associative, and idempotent, combining two of them using subtraction preserves these properties. This satisfies the CRDT requirements.

## Real-World Applications

- **Reddit Karma**: Users can upvote (increment) or downvote (decrement).
- **Inventory Management**: Items added to stock or sold/removed.
- **Live Spectator Count**: People joining and leaving a stream.

## Code Example

```typescript
const counterA = new PNCounter("node-1");
const counterB = new PNCounter("node-2");

counterA.increment(10);
counterA.decrement(2); // node-1: 8

counterB.increment(5); // node-2: 5

counterA.merge(counterB);
console.log(counterA.value); // (10 + 5) - (2) = 13
```
