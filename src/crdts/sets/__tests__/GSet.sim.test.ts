import { GSet } from "../GSet";
import { createSeededRandom } from "../../../utils/test-helpers";

describe("GSet Simulation (Chaos Monkey)", () => {
  it("should converge perfectly with random additions", () => {
    const numNodes = 5;
    const numOps = 200;
    const nodes: GSet<string>[] = [];
    const random = createSeededRandom(42);

    for (let i = 0; i < numNodes; i++) {
      nodes.push(new GSet());
    }

    const ops: (() => void)[] = [];
    const elements = ["A", "B", "C", "D", "E", "F", "G", "H"];

    for (let i = 0; i < numOps; i++) {
      const nodeIndex = Math.floor(random() * numNodes);
      const element = elements[Math.floor(random() * elements.length)]!;
      ops.push(() => {
        nodes[nodeIndex]!.add(element);
      });
    }

    // Merges
    for (let i = 0; i < 50; i++) {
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
