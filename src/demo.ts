import { GCounter, PNCounter, GSet, LWWSet } from "./index";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const logSection = (name: string) => {
  console.log(`\n${"=".repeat(50)}`);
  console.log(`💠 SECTION: ${name}`);
  console.log(`${"=".repeat(50)}\n`);
};

const logAction = (node: string, action: string, value?: any) => {
  const valueStr = value !== undefined ? ` -> ${JSON.stringify(value)}` : "";
  console.log(`  [${node}] ⚡ ${action}${valueStr}`);
};

const logState = (label: string, value: any) => {
  console.log(`  📊 ${label}:`, value);
};

async function runDemo() {
  console.log("\n" + "✨".repeat(25));
  console.log("🚀 CRDT LIBRARY LIVE DEMO 🚀");
  console.log("✨".repeat(25) + "\n");
  console.log("Simulating distributed state synchronization...\n");

  await sleep(1000);

  // 1. G-Counter (Grow-only Counter)
  logSection("G-Counter (Grow-only)");
  const g1 = new GCounter("node-A");
  const g2 = new GCounter("node-B");

  logAction("node-A", "increment", 5);
  g1.increment(5);
  await sleep(500);

  logAction("node-B", "increment", 3);
  g2.increment(3);
  await sleep(500);

  logAction("System", "Merging node-B into node-A...");
  g1.merge(g2);
  await sleep(800);

  logState("Final G-Counter Value", g1.value);
  console.log("  ✅ Expected: 8");

  await sleep(1500);

  // 2. PN-Counter (Positive-Negative Counter)
  logSection("PN-Counter (Increments & Decrements)");
  const pn1 = new PNCounter("node-A");
  const pn2 = new PNCounter("node-B");

  logAction("node-A", "increment", 10);
  pn1.increment(10);
  await sleep(500);

  logAction("node-A", "decrement", 2);
  pn1.decrement(2);
  await sleep(500);

  logAction("node-B", "increment", 5);
  pn2.increment(5);
  await sleep(500);

  logAction("System", "Merging node-B into node-A...");
  pn1.merge(pn2);
  await sleep(800);

  logState("Final PN-Counter Value", pn1.value);
  console.log("  ✅ Expected: 13");

  await sleep(1500);

  // 3. G-Set (Grow-only Set)
  logSection("G-Set (Grow-only Set)");
  const gs1 = new GSet<string>(["Alice"]);
  const gs2 = new GSet<string>(["Bob"]);

  logAction("node-A", "Added", "Alice");
  await sleep(400);

  logAction("node-B", "Added", "Bob");
  gs2.add("Bob");
  await sleep(400);

  logAction("System", "Merging node-B into node-A...");
  gs1.merge(gs2);
  await sleep(800);

  logState("Final G-Set Elements", [...gs1.value]);
  console.log("  ✅ Expected: ['Alice', 'Bob']");

  await sleep(1500);

  // 4. LWW-Set (Last-Write-Wins Set)
  logSection("LWW-Set (Last-Write-Wins logic)");
  const lww1 = new LWWSet<string>("node-A");
  const lww2 = new LWWSet<string>("node-B");

  logAction("node-A", "Added 'Item-X' at t=100", "Item-X");
  lww1.add("Item-X", 100);
  await sleep(600);

  logAction("node-B", "Added 'Item-Y' at t=101", "Item-Y");
  lww2.add("Item-Y", 101);
  await sleep(600);

  logAction("node-B", "REMOVED 'Item-X' at t=105", "Item-X");
  lww2.remove("Item-X", 105);
  await sleep(600);

  logAction("System", "Merging node-B into node-A...");
  lww1.merge(lww2);
  await sleep(1000);

  logState("Final LWW-Set Elements", [...lww1.value]);
  console.log(
    "  💡 Item-X was removed because the delete timestamp (105) > add timestamp (100).",
  );
  console.log("  ✅ Expected: ['Item-Y']");

  await sleep(1000);
  console.log("\n" + "⭐".repeat(25));
  console.log("✨ ALL DEMOS COMPLETED SUCCESSFULY ✨");
  console.log("⭐".repeat(25) + "\n");
}

runDemo().catch(console.error);
