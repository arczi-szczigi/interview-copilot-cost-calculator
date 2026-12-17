#!/usr/bin/env node
// What N hours of live interview help cost this month with each AI interview copilot.
// Usage: node index.js [hours ...]   (default: 1 3 10)
const { tools, checked } = require('./prices.json');

const hoursOf = (h) => (h === 'Infinity' ? Infinity : h);

function cheapest(tool, hoursNeeded) {
  let best = null;
  for (const o of tool.options) {
    const h = hoursOf(o.hours);
    const units = o.stackable ? Math.ceil(hoursNeeded / h) : h >= hoursNeeded ? 1 : null;
    if (units === null) continue;
    const cost = +(units * o.price).toFixed(2);
    if (!best || cost < best.cost) best = { cost, how: units > 1 ? `${units} x ${o.label}` : o.label };
  }
  return best;
}

const asked = process.argv.slice(2).map(Number).filter((n) => n > 0);
console.log(`Prices checked ${checked}. Month to month, no yearly prepay.`);
for (const n of asked.length ? asked : [1, 3, 10]) {
  console.log(`\n${n} hour(s) of live help this month`);
  tools
    .map((t) => ({ name: t.name, ...cheapest(t, n) }))
    .filter((r) => r.cost !== undefined)
    .sort((a, b) => a.cost - b.cost)
    .forEach((r) => console.log(`  $${r.cost.toFixed(2).padStart(7)}  ${r.name} (${r.how})`));
}
