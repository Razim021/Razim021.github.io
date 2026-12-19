/** Softmax of dot products. Row i, column j: how strongly word i attends to word j. Each row sums to 1. */
export function attention(vectors: readonly (readonly number[])[]): number[][] {
  return vectors.map((query) => {
    const scores = vectors.map((key) => Math.exp(query.reduce((sum, q, d) => sum + q * key[d], 0)));
    const total = scores.reduce((sum, s) => sum + s, 0);
    return scores.map((s) => s / total);
  });
}
