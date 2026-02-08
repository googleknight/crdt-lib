import { PNCounter } from "../PNCounter";

describe("PNCounter Tests", () => {
  it("should initialize with zero", () => {
    const counter = new PNCounter("a");
    expect(counter.value).toBe(0);
  });

  it("should increment and decrement correctly", () => {
    const counter = new PNCounter("a");
    counter.increment(10);
    counter.decrement(3);
    expect(counter.value).toBe(7);
  });

  it("should handle multiple nodes and converge", () => {
    const nodeA = new PNCounter("node-A");
    const nodeB = new PNCounter("node-B");

    nodeA.increment(5); // A: 5
    nodeB.increment(10); // B: 10
    nodeA.decrement(2); // A: 3
    nodeB.decrement(8); // B: 2

    nodeA.merge(nodeB);
    nodeB.merge(nodeA);

    // Total increments: 5 + 10 = 15
    // Total decrements: 2 + 8 = 10
    // Result: 15 - 10 = 5
    expect(nodeA.value).toBe(5);
    expect(nodeB.value).toBe(5);
  });

  it("should be idempotent", () => {
    const nodeA = new PNCounter("node-A");
    const nodeB = new PNCounter("node-B");

    nodeA.increment(5);
    nodeB.decrement(3);

    nodeA.merge(nodeB);
    const value = nodeA.value;

    nodeA.merge(nodeB);
    nodeA.merge(nodeB);

    expect(nodeA.value).toBe(value);
  });
});
