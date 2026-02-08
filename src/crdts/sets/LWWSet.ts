import { ICRDT, INodeBased } from "../../interfaces";

/**
 * LWW-Set (Last-Write-Wins Set) element structure
 */
interface ElementRecord<T> {
  element: T;
  timestamp: number;
}

/**
 * LWW-Set (Last-Write-Wins Set)
 * A state-based CRDT that supports additions and removals using timestamps.
 */
export class LWWSet<T> implements ICRDT<ReadonlySet<T>>, INodeBased {
  private addSet: Map<T, number> = new Map();
  private removeSet: Map<T, number> = new Map();

  constructor(public readonly nodeId: string) {}

  /**
   * Adds an element to the set with a current timestamp.
   */
  add(element: T, timestamp: number = Date.now()): void {
    const existing = this.addSet.get(element) || 0;
    this.addSet.set(element, Math.max(existing, timestamp));
  }

  /**
   * Removes an element from the set with a current timestamp.
   */
  remove(element: T, timestamp: number = Date.now()): void {
    const existing = this.removeSet.get(element) || 0;
    this.removeSet.set(element, Math.max(existing, timestamp));
  }

  /**
   * Checks if an element is in the set.
   * Logic: (In addSet) AND (NOT in removeSet OR addTimestamp >= removeTimestamp)
   * We use add-bias (>=) for tie-breaking.
   */
  lookup(element: T): boolean {
    const addTs = this.addSet.get(element);
    if (addTs === undefined) return false;

    const removeTs = this.removeSet.get(element);
    if (removeTs === undefined) return true;

    return addTs >= removeTs;
  }

  /**
   * Returns the current set of elements that passed the lookup check.
   */
  get value(): ReadonlySet<T> {
    const result = new Set<T>();
    for (const element of this.addSet.keys()) {
      if (this.lookup(element)) {
        result.add(element);
      }
    }
    return result;
  }

  /**
   * Merges another LWWSet into this one.
   */
  merge(other: LWWSet<T>): void {
    // Merge Add Set
    for (const [element, timestamp] of other.addSet.entries()) {
      const current = this.addSet.get(element) || 0;
      this.addSet.set(element, Math.max(current, timestamp));
    }

    // Merge Remove Set
    for (const [element, timestamp] of other.removeSet.entries()) {
      const current = this.removeSet.get(element) || 0;
      this.removeSet.set(element, Math.max(current, timestamp));
    }
  }

  /**
   * Returns a copy of the internal sets for inspection.
   */
  getState() {
    return {
      addSet: new Map(this.addSet),
      removeSet: new Map(this.removeSet),
    };
  }
}
