# G-Counter (Grow-only Counter)

## What is it?

A **G-Counter** is a state-based CRDT that represents a counter that can only be incremented. It is one of the simplest CRDTs and serves as a building block for more complex structures.

## How it works

Mathematically, a G-Counter is a vector of counts, where each dimension in the vector corresponds to a unique node in the distributed system.

- **State**: A map/vector where each entry `P[i]` is the count incremented by node `i`.
- **Query (Value)**: The sum of all values in the vector: `sum(P[0], P[1], ..., P[n])`.
- **Increment**: Only node `i` can increment its own entry `P[i]`.
- **Merge**: To merge two G-Counters `A` and `B`, we take the maximum value for each entry: `Merge(A, B) = [max(A[0], B[0]), max(A[1], B[1]), ..., max(A[n], B[n])]`.

## Why maximum?

The "max" operation ensures that even if updates happen concurrently or in different orders, all nodes will eventually converge to the state that reflects all increments.

## Real-World Applications

- **YouTube View Counts**: Views only go up. Multiple servers can track views and merge them eventually.
- **Odometer**: Total mileage of a car only increases.
- **Server Requests**: Counting the total number of requests handled by a distributed cluster.

## Code Example

```typescript
const counterA = new GCounter("node-1");
const counterB = new GCounter("node-2");

counterA.increment(); // node-1: 1
counterB.increment(); // node-2: 1
counterB.increment(); // node-2: 2

counterA.merge(counterB);
console.log(counterA.value); // 3 (1 from node-1 + 2 from node-2)
```
