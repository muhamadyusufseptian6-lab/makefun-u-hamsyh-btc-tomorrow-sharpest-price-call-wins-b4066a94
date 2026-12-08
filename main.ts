// BTC Tomorrow: Sharpest Price Call Wins
// (u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
//
// Writes ONE call (2 sentences, 226 chars) for tomorrow, 9 Dec 2026, to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (fallback /output).
// Live anchor, fetched 8 Dec 2026 ~07:26 WIB (Kraken public API, no key):
//   BTC $47,186.50; 24h range $47,105.30-$47,543.00; 7 Dec close $47,400.00;
//   7 Dec high $48,736.60 (invalidation), 7 Dec low $45,846.10 (target),
//   weekend flush low $40,844 (Sat 5 Dec).
// Catalyst (real, within 24h): the Fed's final 2026 decision lands tomorrow,
// 9 Dec — a 25bp hike to 4.00-4.25% is ~95% priced in (CME FedWatch), so the
// live wire is Chair Warsh's dot plot + press conference; ~60% of economists
// surveyed expect at least one more hike by Mar 2027. U.S. spot BTC ETFs
// bled $1.8B last week ($536M on 4 Dec alone), so no fresh money holds the
// relief rally. Thesis: priced-in hike, hawkish dot plot, rally reverses to
// Monday's printed low. Dead above Monday's printed high.
// No backtest, no win rate, no track record claimed: one call, one thesis.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const CALL =
  "Bitcoin slides to $45,846 tomorrow: Warsh hikes 25bp exactly as priced, " +
  "but his dot plot keeps a March hike alive, and the dip buyers who caught " +
  "the $40,844 low are spent after a $1.8B week of ETF outflows. " +
  "Dead above $48,736.";

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, CALL, "utf8");

// Read-back self-check: fail loudly rather than ship a gate-invalid entry.
const written = readFileSync(outFile, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 400) {
  throw new Error(`entry.txt gate fail: ${chars} chars (need 1-400)`);
}
if (written.trim().length === 0) {
  throw new Error("entry.txt gate fail: only whitespace");
}
if (written.endsWith("\n")) {
  throw new Error("entry.txt gate fail: trailing newline");
}
const sentences = written.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry.txt gate fail: ${sentences.length} sentences (need 1-2)`);
}
const prices = written.match(/\$\d[\d,]*/g) || [];
if (prices.length < 2) {
  throw new Error(`entry.txt gate fail: ${prices.length} $ prices (need >= 2)`);
}
if (!/dead (above|below) \$\d/i.test(written)) {
  throw new Error("entry.txt gate fail: no exact-price invalidation");
}
