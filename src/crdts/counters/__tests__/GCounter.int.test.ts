import { GCounter } from "../GCounter";

describe("GCounter Integration Tests", () => {
  it("should converge eventually (Commutativity)", () => {
    const nodeA = new GCounter("node-A");
    const nodeB = new GCounter("node-B");

    nodeA.increment(2);
    nodeB.increment(3);

    // Merge A into B
    nodeB.merge(nodeA);
    // Merge B into A
    nodeA.merge(nodeB);

    expect(nodeA.value).toBe(5);
    expect(nodeB.value).toBe(5);
    expect(nodeA.value).toBe(nodeB.value);
  });

  it("should be idempotent", () => {
    const nodeA = new GCounter("node-A");
    const nodeB = new GCounter("node-B");

    nodeA.increment(2);
    nodeB.increment(3);

    nodeA.merge(nodeB);
    const valueAfterFirstMerge = nodeA.value;

    nodeA.merge(nodeB);
    nodeA.merge(nodeB);

    expect(nodeA.value).toBe(valueAfterFirstMerge);
  });

  it("should be associative", () => {
    const nodeA = new GCounter("node-A");
    const nodeB = new GCounter("node-B");
    const nodeC = new GCounter("node-C");

    nodeA.increment(1);
    nodeB.increment(2);
    nodeC.increment(3);

    // (A merge B) merge C
    const result1 = new GCounter("res-1");
    result1.merge(nodeA);
    result1.merge(nodeB);
    result1.merge(nodeC);

    // A merge (B merge C)
    const result2 = new GCounter("res-2");
    result2.merge(nodeB);
    result2.merge(nodeC);
    result2.merge(nodeA);

    expect(result1.value).toBe(6);
    expect(result2.value).toBe(6);
    expect(result1.value).toBe(result2.value);
  });
});
