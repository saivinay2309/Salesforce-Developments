import test from 'node:test';
import assert from 'node:assert/strict';
import {matchSlot,caseQueue,dealReview} from './force-app/main/default/lwc/decisionRules/decisionRules.js';
for (const [fn,input,expected] of [
    [matchSlot,540,'Next opening • 9:00'],[matchSlot,541,'Next opening • 10:30'],
    [matchSlot,901,'Waitlist • no later slot today'],
    [caseQueue,5,'On track • 3h left'],[caseQueue,6,'At risk • 2h left'],
    [caseQueue,8,'Escalate • response due'],[dealReview,10,'Within rep authority'],
    [dealReview,20,'Manager review'],[dealReview,21,'Director review']
]) test(fn.name+' '+input,()=>assert.equal(fn(input),expected));
