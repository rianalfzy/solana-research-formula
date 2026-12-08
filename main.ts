// Deterministic daily Solana research formula, revised for clarity.
// No network, randomness, clock, or input is used; the formula never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `SOL-3GATE: DAILY SOLANA RESEARCH FORMULA

Run at 07:00 Asia/Jakarta, then recheck every 4 hours. Read Birdeye and DexScreener for price, liquidity, volume and pool age; Helius for wallet activity, holder concentration and large transfers; DefiLlama for Solana TVL and stablecoin supply; Pyth for the SOL reference price. Store every snapshot with its timestamp so each alert can be audited later.

Gate 1, safety and tradability: reject a token if liquidity is below $250,000, the largest non-pool wallet holds over 8% of supply, mint or freeze authority is still active, or the main pool is under 24 hours old. Gate 2, unusual demand: require 24-hour volume at least 3x its 7-day average, at least 150 unique buyers in 24 hours, and buy volume above sell volume. Gate 3, confirmation: require price above its 4-hour VWAP, SOL not down more than 5% in 4 hours, and Solana TVL not down more than 3% in 24 hours. A token must pass all three gates; one failed gate means watchlist only, never an alert.

Score survivors from 0 to 100: liquidity depth 25, volume expansion 25, unique-buyer growth 20, holder distribution 15, and market regime 15. Alert only at 75 or higher. Send one compact alert with token, score, price, liquidity, volume multiple, largest holder, the three gate results, and the main risk. Route score 75-84 to the daily digest and 85+ to an immediate alert. Deduplicate by token for 24 hours unless the score rises by at least 10 points or a gate changes from pass to fail.

Close the loop every night: record alert price, 4-hour and 24-hour returns, maximum drawdown, and whether liquidity stayed above $250,000. Review false positives weekly; change one threshold at a time and keep the old version for comparison. On a quiet Sunday the system sends only the digest; on a violent day Gate 3 blocks alerts until the regime stabilises. The formula finds candidates for research, never places trades automatically.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
