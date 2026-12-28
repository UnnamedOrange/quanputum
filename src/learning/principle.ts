type Copy = readonly [string, string];
export interface Prediction {
  given?: Copy;
  question: Copy;
  options: readonly [Copy, Copy, ...Copy[]];
  answer: number;
  explanation: Copy;
}
export interface Principle {
  question: Copy;
  tryIt: Copy;
  observation: Copy;
  equation?: string;
  reasoning: Copy;
  derivation?: { question: Copy; text: Copy; equation: string };
  check: Prediction;
}
