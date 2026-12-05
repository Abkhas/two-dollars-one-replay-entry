// Two Dollars, One Replay: paper bot for the pump.fun bonding-curve replay.
// The strategy lives in strategy.ts; the SDK shim is vendored beside it.
import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
