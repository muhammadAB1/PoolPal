// Read-only source probe: Node 22.18+ or Node 24. Only imports pure subscriptionPlans.ts.
// Run against trusted repository archive; no provider calls or customer data.
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFile } from 'node:fs/promises';
const root = resolve(process.argv[2] ?? '.');
const p = await import(pathToFileURL(resolve(root, 'data/subscriptionPlans.ts')).href);
const plans = await readFile(resolve(root, 'app/(subscription)/plans.tsx'), 'utf8');
const extras = await readFile(resolve(root, 'components/AddPoolCard.tsx'), 'utf8');
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
const detachedFixture = [{id:'pool-A',body_type:'pool',spa_attachment:'Detached'}, {id:'spa-A',body_type:'hot_tub',parent_pool_id:'pool-A'}];
const cases = [
  {name:'single pool',sourceInput:[{id:'p'}],expected:1},
  {name:'standalone spa',sourceInput:[{id:'s',body_type:'hot_tub'}],expected:1},
  {name:'detached spa with parent id',sourceInput:detachedFixture,expected:2},
  {name:'separate pool and standalone spa',sourceInput:[{id:'p'},{id:'s',body_type:'hot_tub'}],expected:2}
].map(({name,sourceInput,expected})=>({name,sourceCounter:p.countPlanPools(sourceInput),approvedExpected:expected}));
const empty = (code,name)=>new RegExp('const '+name+' = \\(\\) => \\{\\s*//[^\\n]*\\s*\\};').test(code);
console.log(JSON.stringify({
 scope:'Source probe only; stub detection matches current simple handler structure, not runtime billing verification.',
 poolCounterCases:cases,
 stubHandlers:{continueToCheckout:empty(plans,'continueToCheckout'),redeemCode:empty(plans,'redeemCode'),restorePurchases:empty(plans,'restorePurchases'),buyExtraPool:empty(extras,'buyExtraPool')},
 sourcePremiumYearlyUSD:p.PAID_PLANS.premium.price,
 sourceExtraMonthlyUSD:p.EXTRA_POOL_PRICE,
 detectedNativeBillingDependencies:Object.keys(pkg.dependencies??{}).filter(x=>/purchases|revenuecat|(?:^|-)iap$|in-app-purchase|billing-client/i.test(x)),
},null,2));
