import { LWWSet } from "../LWWSet";
import { createSeededRandom } from "../../../utils/test-helpers";

describe("LWWSet Simulation (Chaos Monkey)", () => {
  it("should converge perfectly with random additions and removals", () => {
    const numNodes = 5;
    const numOps = 300;
    const nodes: LWWSet<string>[] = [];
    const random = createSeededRandom(42);
    let virtualClock = 0;

    for (let i = 0; i < numNodes; i++) {
      nodes.push(new LWWSet(`node-${i}`));
    }

    const ops: (() => void)[] = [];
    const elements = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];

    for (let i = 0; i < numOps; i++) {
      const nodeIndex = Math.floor(random() * numNodes);
      const element = elements[Math.floor(random() * elements.length)]!;
      const isAdd = random() > 0.3;
      const ts = virtualClock++; // Incrementing virtual clock to ensure causal ordering for simulation

      ops.push(() => {
        if (isAdd) {
          nodes[nodeIndex]!.add(element, ts);
        } else {
          nodes[nodeIndex]!.remove(element, ts);
        }
      });
    }

    // Merges
    for (let i = 0; i < 100; i++) {
      ops.push(() => {
        const from = Math.floor(random() * numNodes);
        const to = Math.floor(random() * numNodes);
        if (from !== to) {
          nodes[to]!.merge(nodes[from]!);
        }
      });
    }

    // Shuffle
    for (let i = ops.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [ops[i], ops[j]] = [ops[j]!, ops[i]!];
    }

    ops.forEach((op) => op());

    // Sync
    for (let i = 0; i < numNodes; i++) {
      for (let j = 0; j < numNodes; j++) {
        if (i !== j) {
          nodes[j]!.merge(nodes[i]!);
        }
      }
    }

    const firstNodeState = [...nodes[0]!.value].sort();
    nodes.forEach((node) => {
      expect([...node.value].sort()).toEqual(firstNodeState);
    });
  });
});
