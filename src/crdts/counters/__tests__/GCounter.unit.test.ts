import { GCounter } from "../GCounter";

describe("GCounter Unit Tests", () => {
  it("should initialize with zero", () => {
    const counter = new GCounter("a");
    expect(counter.value).toBe(0);
  });

  it("should increment correctly", () => {
    const counter = new GCounter("a");
    counter.increment();
    expect(counter.value).toBe(1);
    counter.increment(5);
    expect(counter.value).toBe(6);
  });

  it("should throw on negative increment", () => {
    const counter = new GCounter("a");
    expect(() => counter.increment(-1)).toThrow();
  });

  it("should handle multiple nodes", () => {
    const counter = new GCounter("a");
    counter.increment(2);

    // Simulate internal state from another node (this is a bit hacky but works for unit testing logic)
    // In a real scenario, this would come from a merge.
    const counterB = new GCounter("b");
    counterB.increment(3);

    counter.merge(counterB);
    expect(counter.value).toBe(5);
  });
});
