import { GSet } from "../GSet";

describe("GSet Tests", () => {
  it("should initialize empty", () => {
    const set = new GSet<string>();
    expect(set.value.size).toBe(0);
  });

  it("should add elements correctly", () => {
    const set = new GSet<string>();
    set.add("Alice");
    set.add("Bob");
    expect(set.lookup("Alice")).toBe(true);
    expect(set.lookup("Bob")).toBe(true);
    expect(set.lookup("Charlie")).toBe(false);
    expect(set.value.size).toBe(2);
  });

  it("should merge sets correctly (Union)", () => {
    const setA = new GSet<string>();
    const setB = new GSet<string>();

    setA.add("Alice");
    setB.add("Bob");
    setB.add("Alice");

    setA.merge(setB);
    expect(setA.lookup("Alice")).toBe(true);
    expect(setA.lookup("Bob")).toBe(true);
    expect(setA.value.size).toBe(2);
  });

  it("should be commutative, associative, and idempotent", () => {
    const setA = new GSet<number>([1, 2]);
    const setB = new GSet<number>([2, 3]);
    const setC = new GSet<number>([3, 4]);

    // Idempotent
    setA.merge(setA);
    expect(setA.value.size).toBe(2);

    // Commutative
    const setA1 = new GSet<number>([1, 2]);
    const setB1 = new GSet<number>([2, 3]);
    setA1.merge(setB1);

    const setA2 = new GSet<number>([1, 2]);
    const setB2 = new GSet<number>([2, 3]);
    setB2.merge(setA2);

    expect([...setA1.value].sort()).toEqual([...setB2.value].sort());

    // Associative
    const res1 = new GSet<number>([1, 2]);
    res1.merge(setB);
    res1.merge(setC);

    const res2 = new GSet<number>([2, 3]);
    res2.merge(setC);
    res2.merge(setA);

    expect([...res1.value].sort()).toEqual([...res2.value].sort());
  });
});
