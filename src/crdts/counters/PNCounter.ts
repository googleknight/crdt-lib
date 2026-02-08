import { ICRDT, INodeBased } from "../../interfaces";
import { GCounter } from "./GCounter";

/**
 * PN-Counter (Positive-Negative Counter)
 * A state-based CRDT that supports both increment and decrement.
 */
export class PNCounter implements ICRDT<number>, INodeBased {
  private pCounter: GCounter;
  private nCounter: GCounter;

  constructor(public readonly nodeId: string) {
    this.pCounter = new GCounter(nodeId);
    this.nCounter = new GCounter(nodeId);
  }

  /**
   * Increments the counter.
   */
  increment(amount: number = 1): void {
    this.pCounter.increment(amount);
  }

  /**
   * Decrements the counter (by incrementing the internal negative counter).
   */
  decrement(amount: number = 1): void {
    this.nCounter.increment(amount);
  }

  /**
   * Returns the current value (Positive sum - Negative sum).
   */
  get value(): number {
    return this.pCounter.value - this.nCounter.value;
  }

  /**
   * Merges another PNCounter into this one.
   */
  merge(other: PNCounter): void {
    this.pCounter.merge(other.pCounter);
    this.nCounter.merge(other.nCounter);
  }

  /**
   * Returns the internal state of both G-Counters.
   */
  getState() {
    return {
      p: this.pCounter.getState(),
      n: this.nCounter.getState(),
    };
  }
}
