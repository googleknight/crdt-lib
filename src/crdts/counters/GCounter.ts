import { ICRDT, INodeBased } from "../../interfaces";

/**
 * G-Counter (Grow-only Counter)
 * A state-based CRDT that can only be incremented.
 */
export class GCounter implements ICRDT<number>, INodeBased {
  private state: Map<string, number> = new Map();

  constructor(public readonly nodeId: string) {
    this.state.set(nodeId, 0);
  }

  /**
   * Increments the counter for the current node.
   * @param amount The amount to increment by (must be non-negative).
   */
  increment(amount: number = 1): void {
    if (amount < 0) {
      throw new Error(
        "G-Counter can only be incremented by non-negative amounts.",
      );
    }
    const current = this.state.get(this.nodeId) || 0;
    this.state.set(this.nodeId, current + amount);
  }

  /**
   * Returns the total sum of all increments across all nodes.
   */
  get value(): number {
    let total = 0;
    for (const val of this.state.values()) {
      total += val;
    }
    return total;
  }

  /**
   * Merges another GCounter into this one by taking the maximum count for each node.
   */
  merge(other: GCounter): void {
    for (const [nodeId, count] of other.state.entries()) {
      const current = this.state.get(nodeId) || 0;
      this.state.set(nodeId, Math.max(current, count));
    }
  }

  /**
   * Returns a copy of the internal state.
   */
  getState(): Map<string, number> {
    return new Map(this.state);
  }
}
