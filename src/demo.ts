import { GCounter, PNCounter, GSet, LWWSet } from "./index";

async function runDemo() {
  console.log("🚀 CRDT Library Live Demo\n");

  // 1. G-Counter
  console.log("--- G-Counter ---");
  const g1 = new GCounter("node-1");
  const g2 = new GCounter("node-2");
  g1.increment(5);
  g2.increment(3);
  g1.merge(g2);
  console.log(`G-Counter Value: ${g1.value} (Expected: 8)\n`);

  // 2. PN-Counter
  console.log("--- PN-Counter ---");
  const pn1 = new PNCounter("node-1");
  const pn2 = new PNCounter("node-2");
  pn1.increment(10);
  pn1.decrement(2);
  pn2.increment(5);
  pn1.merge(pn2);
  console.log(`PN-Counter Value: ${pn1.value} (Expected: 13)\n`);

  // 3. G-Set
  console.log("--- G-Set ---");
  const gs1 = new GSet<string>(["Alice"]);
  const gs2 = new GSet<string>(["Bob", "Alice"]);
  gs1.merge(gs2);
  console.log(`G-Set Value:`, [...gs1.value], `(Expected: ['Alice', 'Bob'])\n`);

  // 4. LWW-Set
  console.log("--- LWW-Set ---");
  const lww1 = new LWWSet<string>("node-1");
  const lww2 = new LWWSet<string>("node-2");

  lww1.add("Item A", 100);
  lww2.add("Item B", 101);
  lww2.remove("Item A", 102); // Deletes Item A with a later timestamp

  lww1.merge(lww2);
  console.log(`LWW-Set Value:`, [...lww1.value], `(Expected: ['Item B'])\n`);

  console.log("✨ All demos completed successfully!");
}

runDemo().catch(console.error);
