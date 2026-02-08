import { ICRDT } from "../../interfaces";

/**
 * G-Set (Grow-only Set)
 * A state-based CRDT that supports only additions.
 */
export class GSet<T> implements ICRDT<ReadonlySet<T>> {
  private state: Set<T> = new Set();

  constructor(initialElements?: Iterable<T>) {
    if (initialElements) {
      for (const element of initialElements) {
        this.state.add(element);
      }
    }
  }

  /**
   * Adds an element to the set.
   */
  add(element: T): void {
    this.state.add(element);
  }

  /**
   * Checks if an element exists in the set.
   */
  lookup(element: T): boolean {
    return this.state.has(element);
  }

  /**
   * Returns the current state as a ReadonlySet.
   */
  get value(): ReadonlySet<T> {
    return new Set(this.state);
  }

  /**
   * Merges another GSet into this one using set union.
   */
  merge(other: GSet<T>): void {
    for (const element of other.state) {
      this.state.add(element);
    }
  }

  /**
   * Returns a copy of the internal state.
   */
  getState(): Set<T> {
    return new Set(this.state);
  }
}
