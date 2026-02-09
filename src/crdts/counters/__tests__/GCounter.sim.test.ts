import { GCounter } from "../GCounter";
import { createSeededRandom } from "../../../utils/test-helpers";

describe("GCounter Simulation (Chaos Monkey)", () => {
  it("should converge perfectly across 5 nodes with 100+ random operations", () => {
    const numNodes = 5;
    const numOps = 200;
    const nodes: GCounter[] = [];
    const random = createSeededRandom(42);

    // Initialize 5 nodes
    for (let i = 0; i < numNodes; i++) {
      nodes.push(new GCounter(`node-${i}`));
    }

    // List of operations to perform
    const ops: (() => void)[] = [];

    for (let i = 0; i < numOps; i++) {
      const nodeIndex = Math.floor(random() * numNodes);
      const amount = Math.floor(random() * 10) + 1;

      ops.push(() => {
        nodes[nodeIndex]!.increment(amount);
      });
    }

    // Randomly interleave merges
    for (let i = 0; i < 50; i++) {
      ops.push(() => {
        const from = Math.floor(random() * numNodes);
        const to = Math.floor(random() * numNodes);
        if (from !== to) {
          nodes[to]!.merge(nodes[from]!);
        }
      });
    }

    // Shuffle operations
    for (let i = ops.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [ops[i], ops[j]] = [ops[j]!, ops[i]!];
    }

    // Execute all operations in "chaotic" order
    ops.forEach((op) => op());

    // Final full sync: Merge every node into every other node
    for (let i = 0; i < numNodes; i++) {
      for (let j = 0; j < numNodes; j++) {
        if (i !== j) {
          nodes[j]!.merge(nodes[i]!);
        }
      }
    }

    // Verify all nodes converged to the same value
    const finalValue = nodes[0]!.value;
    nodes.forEach((node, index) => {
      expect(node.value).toBe(finalValue);
      // console.log(`Node ${index} value: ${node.value}`);
    });
  });
});
