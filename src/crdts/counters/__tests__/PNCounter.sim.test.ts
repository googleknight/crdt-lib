import { PNCounter } from "../PNCounter";
import { createSeededRandom } from "../../../utils/test-helpers";

describe("PNCounter Simulation (Chaos Monkey)", () => {
  it("should converge perfectly across 5 nodes with random increments and decrements", () => {
    const numNodes = 5;
    const numOps = 300;
    const nodes: PNCounter[] = [];
    const random = createSeededRandom(42);

    for (let i = 0; i < numNodes; i++) {
      nodes.push(new PNCounter(`node-${i}`));
    }

    const ops: (() => void)[] = [];

    for (let i = 0; i < numOps; i++) {
      const nodeIndex = Math.floor(random() * numNodes);
      const amount = Math.floor(random() * 5) + 1;
      const isIncrement = random() > 0.4; // Slightly biased towards increment

      ops.push(() => {
        if (isIncrement) {
          nodes[nodeIndex]!.increment(amount);
        } else {
          nodes[nodeIndex]!.decrement(amount);
        }
      });
    }

    // Chaotic merges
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

    // Final full sync
    for (let i = 0; i < numNodes; i++) {
      for (let j = 0; j < numNodes; j++) {
        if (i !== j) {
          nodes[j]!.merge(nodes[i]!);
        }
      }
    }

    const finalValue = nodes[0]!.value;
    nodes.forEach((node) => {
      expect(node.value).toBe(finalValue);
    });
  });
});
