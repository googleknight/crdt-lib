/**
 * A simple seeded random number generator (LCG).
 * Useful for deterministic simulation tests.
 */
export function createSeededRandom(seed: number) {
  let currentSeed = seed;

  // Parameters for a simple LCG
  const m = 2 ** 31 - 1;
  const a = 1103515245;
  const c = 12345;

  return function () {
    currentSeed = (a * currentSeed + c) % m;
    return currentSeed / m;
  };
}
