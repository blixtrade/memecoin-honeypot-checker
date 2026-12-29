import { call, addr, API, KEY_URL, MemecoinApiError } from './lib/client.js';
import { usd, pct, num, short, ago, yes, table } from './lib/format.js';
export { API, KEY_URL, MemecoinApiError };
export const USAGE = 'Usage: memecoin-honeypot-checker <mint> [--json]';

/** Quote a small buy and selling it back. Nothing is signed or sent. */
export const sellTest = (mint, o = {}) => call('/v1/memecoin/token/' + addr(mint, 'mint') + '/sell-test', o);

export function view(d) {
  return [
    d.mint,
    'Can buy:   ' + yes(d.can_buy),
    'Can sell:  ' + yes(d.can_sell) + (d.can_sell === false ? '   <-- likely honeypot' : ''),
    'Round trip: spend ' + num(d.spend_sol, 3) + ' SOL, get back ' + num(d.sol_back, 4) + ' SOL (' + num(d.round_trip_loss_pct) + '% lost)',
    'Impact:    buy ' + num(d.buy_impact_pct) + '%, sell ' + num(d.sell_impact_pct) + '%',
    'Verdict:   ' + (d.verdict || '-'),
  ].join('\n');
}

export async function run(args) {
  if (!args._[0]) throw new Error(USAGE);
  const data = await sellTest(args._[0]);
  return { data, text: view(data) };
}
