# LWW-Set (Last-Write-Wins Set)

## What is it?

An **LWW-Set** is a state-based CRDT that supports both **additions** and **removals**. It resolves conflicts by using **timestamps**—the operation with the highest timestamp "wins".

## How it works

The LWW-Set consists of two internal "Grow-only Sets" (or maps):

1. **Add Set**: Stores elements and their corresponding add timestamps.
2. **Remove Set**: Stores elements and their corresponding remove timestamps.

- **State**: `A = { (element, timestamp), ... }` and `R = { (element, timestamp), ... }`.
- **Add(e, t)**: Add `(e, t)` to the Add Set.
- **Remove(e, t)**: Add `(e, t)` to the Remove Set.
- **Lookup(e)**: An element `e` is in the set if:
  - It exists in the Add Set.
  - AND (it is NOT in the Remove Set OR its timestamp in the Add Set is **greater than** its timestamp in the Remove Set).
- **Merge**: Merge the Add Sets and the Remove Sets by taking the maximum timestamp for each element found in both sets.

## Bias (Breaking Ties)

What if the timestamps are exactly the same? Usually, a bias is chosen:

- **Add-bias**: The element is considered present. (Our implementation uses this).
- **Remove-bias**: The element is considered absent.

## Why is it a CRDT?

Merging uses the `max` operation on timestamps and `union` on sets, both of which are associative, commutative, and idempotent.

## Real-World Applications

- **Collaborative Todo Lists**: Users can add tasks or check them off (remove).
- **Shopping Carts**: Adding and removing items.
- **User Settings**: Updating preferences where the latest change should take effect across all devices.

## Code Example

```typescript
const setA = new LWWSet<string>("node-1");
const setB = new LWWSet<string>("node-2");

setA.add("Milk"); // t=100
setB.add("Eggs"); // t=101
setB.remove("Milk"); // t=102 (User B deletes Milk)

setA.merge(setB);
console.log(setA.value); // ['Eggs'] (Milk removed because remove timestamp 102 > add timestamp 100)
```
