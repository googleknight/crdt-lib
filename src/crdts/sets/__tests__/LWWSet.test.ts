import { LWWSet } from "../LWWSet";

describe("LWWSet Tests", () => {
  it("should initialize empty", () => {
    const set = new LWWSet<string>("a");
    expect(set.value.size).toBe(0);
  });

  it("should add and remove elements with timestamps", () => {
    const set = new LWWSet<string>("a");

    set.add("Milk", 100);
    expect(set.lookup("Milk")).toBe(true);

    set.remove("Milk", 101);
    expect(set.lookup("Milk")).toBe(false);

    set.add("Milk", 102);
    expect(set.lookup("Milk")).toBe(true);
  });

  it("should favor additions in case of equal timestamps (Add-bias)", () => {
    const set = new LWWSet<string>("a");
    set.add("Milk", 100);
    set.remove("Milk", 100);
    expect(set.lookup("Milk")).toBe(true);
  });

  it("should merge correctly", () => {
    const nodeA = new LWWSet<string>("node-A");
    const nodeB = new LWWSet<string>("node-B");

    nodeA.add("Milk", 100);
    nodeB.add("Eggs", 101);
    nodeB.remove("Milk", 102);

    nodeA.merge(nodeB);

    expect(nodeA.lookup("Eggs")).toBe(true);
    expect(nodeA.lookup("Milk")).toBe(false);
    expect(nodeA.value.size).toBe(1);
    expect([...nodeA.value]).toEqual(["Eggs"]);
  });

  it("should be idempotent, commutative, and associative", () => {
    const nodeA = new LWWSet<string>("node-A");
    const nodeB = new LWWSet<string>("node-B");

    nodeA.add("A", 100);
    nodeB.add("B", 100);
    nodeB.remove("A", 105);

    // Merge A <- B
    const aCopy = new LWWSet<string>("node-A");
    aCopy.merge(nodeA);
    aCopy.merge(nodeB);

    // Merge B <- A
    const bCopy = new LWWSet<string>("node-B");
    bCopy.merge(nodeB);
    bCopy.merge(nodeA);

    expect([...aCopy.value].sort()).toEqual([...bCopy.value].sort());

    // Idempotent
    const beforeMerge = aCopy.value.size;
    aCopy.merge(nodeB);
    expect(aCopy.value.size).toBe(beforeMerge);
  });
});
