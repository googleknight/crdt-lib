/**
 * Basic interface for all CRDTs.
 * T: The type of the value being stored.
 * V: The type of the value returned by the value property.
 */
export interface ICRDT<V> {
  /**
   * The current value of the CRDT.
   */
  readonly value: V;

  /**
   * Merges another CRDT of the same type into this one.
   * This operation must be associative, commutative, and idempotent.
   */
  merge(other: ICRDT<V>): void;
}

/**
 * Interface for CRDTs that rely on a node ID.
 */
export interface INodeBased {
  readonly nodeId: string;
}
