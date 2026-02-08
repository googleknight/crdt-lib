# 🔮 CRDTs: The "Magic" Behind Real-Time Sync

**Welcome to the reference implementation of Conflict-free Replicated Data Types.**

You know how you can go into a tunnel, keep typing in a shared note, and when you come back online, everything just... works? That's not magic. It's math. And this repo proves it.

This project is a **TypeScript playground** to understand, build, and break CRDTs. No complex academic jargon—just clean code and reliable merge logic.

---

## ⚡️ The "Menu" (What's Inside)

We’ve implemented the core data structures you actually need to know.

| The CRDT       | What it does                                  | Real World Example                       |
| -------------- | --------------------------------------------- | ---------------------------------------- |
| **G-Counter**  | A number that only goes up.                   | YouTube View Counts, Odometers.          |
| **PN-Counter** | A number that goes up and down.               | Reddit Karma, Shopping Cart items.       |
| **G-Set**      | A list you can add to, but never delete from. | Server Logs, Audit Trails.               |
| **LWW-Set**    | A list where the last writer wins.            | User Settings, Collaborative Todo Lists. |

---

## 📂 How It's Structured

We keep things clean. Logic lives in `src`, and tests live right next to the code so you never get lost.

```text
/crdt-lib
├── .github/                   # CI/CD: Automated testing actions
│   └── workflows/
│       └── test.yml
│
├── src/
│   ├── crdts/
│   │   ├── counters/
│   │   │   ├── GCounter.ts
│   │   │   └── __tests__/
│   │   │       ├── GCounter.unit.test.ts
│   │   │       ├── GCounter.int.test.ts
│   │   │       └── GCounter.sim.test.ts
│   │   │
│   │   └── sets/
│   │       ├── LWWSet.ts
│   │       └── __tests__/
│   │           └── ...
│   │
│   ├── interfaces/            # The Contracts (ICRDT, IClock)
│   │   └── index.ts
│   │
│   ├── utils/                 # Helpers (hashing, timestamps)
│   │   └── index.ts
│   │
│   └── index.ts               # The "Barrel File" (Exports everything)
│
├── .gitignore                 # Standard git ignore (node_modules, dist)
├── .eslintrc.json             # Linting rules
├── .prettierrc                # Formatting rules
├── jest.config.js             # Test runner config
├── package.json               # Dependencies & Scripts
├── tsconfig.json              # TypeScript compiler settings
└── README.md                  # The documentation
```

---

## 🛠 Quick Start

Want to see it in action?

```bash
# 1. Clone it
git clone https://github.com/shubham/crdt-reference-library.git

# 2. Install deps
npm install

# 3. Run the live demo
npm run demo

```

### Usage Snippet

Here is the **LWW-Set** (Last-Write-Wins) in action. This is how you solve the "Offline Problem":

```typescript
import { LWWSet } from "./src/types/sets/LWWSet";

const nodeA = new LWWSet("server-1");
const nodeB = new LWWSet("server-2");

// 1. We go offline. Chaos ensues.
nodeA.add("Milk");
nodeB.add("Eggs");
nodeB.add("Milk");
nodeB.remove("Milk"); // User B changed their mind instantly

// 2. Internet comes back. Sync time.
nodeA.merge(nodeB);

// 3. The result?
// 'Milk' is gone because the delete happened slightly later.
console.log(nodeA.value); // ['Eggs']
```

---

## 🧪 The "Chaos" Testing Strategy

CRDTs are easy to write but hard to get right. A simple unit test isn't enough. We use a **3-Tier Testing Strategy** to ensure this code is bulletproof.

| Command             | The Test        | What it proves                                                                                                                             |
| ------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run test:unit` | **Unit**        | "Does the math work?" (Basic logic)                                                                                                        |
| `npm run test:int`  | **Integration** | "Can Node A talk to Node B?" (Merging logic)                                                                                               |
| `npm run test:sim`  | **Simulation**  | **The Chaos Monkey.** We throw 100+ random operations at 5 nodes in random order. If they don't sync perfectly at the end, the test fails. |

To run the full suite:

```bash
npm test

```

---

## 🤝 Want to contribute?

Found a bug? Want to implement a **Sequence CRDT** (Text editing)?

1. Fork it.
2. Create a branch (`feature/cool-new-algo`).
3. Write your code + the 3 tests.
4. PR it.

**Happy Syncing.** 🚀
