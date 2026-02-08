# G-Set (Grow-only Set)

## What is it?

A **G-Set** is a state-based CRDT that represents a set where elements can only be **added**. Once an element is in the set, it can never be removed.

## How it works

Mathematically, a G-Set is simply a set where the merge operation is the **Set Union**.

- **State**: A set `S` of elements.
- **Query (Value)**: The set `S` itself.
- **Add**: `S = S ∪ {e}`.
- **Merge**: `Merge(S1, S2) = S1 ∪ S2`.

## Why is it a CRDT?

Set union is:

- **Commutative**: `A ∪ B = B ∪ A`
- **Associative**: `(A ∪ B) ∪ C = A ∪ (B ∪ C)`
- **Idempotent**: `A ∪ A = A`
  These properties guarantee that any two nodes that have received the same set of "add" operations will eventually have the same state, regardless of the order of delivery.

## Real-World Applications

- **Server Logs**: Items are only ever appended to logs.
- **Audit Trails**: Recording every action taken in a system.
- **User History**: A list of all unique pages a user has visited.

## Code Example

```typescript
const setA = new GSet<string>();
const setB = new GSet<string>();

setA.add("Alice");
setB.add("Bob");
setB.add("Alice"); // Already there, no change.

setA.merge(setB);
console.log(setA.value); // Set { 'Alice', 'Bob' }
```
