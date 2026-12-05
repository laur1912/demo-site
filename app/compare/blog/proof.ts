// Ranking proof for /compare/blog. Empty on purpose until LMR's Search Console
// numbers are pulled. Add one row per LMR post upgraded to the guide format.
// Use the same 3-month window before and after the upgrade date.

export type ProofRow = {
  post: string;
  url: string;
  upgraded: string; // e.g. "May 2026"
  positionBefore: number;
  positionAfter: number;
  clicksBefore: number;
  clicksAfter: number;
};

export const proof: ProofRow[] = [];
