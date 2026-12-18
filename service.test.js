import test from 'node:test';
import assert from 'node:assert/strict';
import {decide} from './force-app/main/default/lwc/decisionRules/service.js';
for(const [id,input,expected] of [
[1,'Repair/high','Urgent support'],[1,'unknown','General support'],[1,'billing','Billing support'],
[2,'FREE GIFT','Manual review'],[2,'repair','Continue intake'],
[3,'+1 202-555-0101','2 possible contacts'],[3,'Jo Ray','1 possible contact'],
[4,500,'Team lead'],[4,501,'Service manager'],[4,2000,'Service manager'],[4,2001,'Director'],[4,-1,'Invalid number'],
[5,359,'On track'],[5,360,'At risk'],[5,480,'Escalate'],
[6,'A17 | Invoice copy','Review case C-104'],[6,'A18 | Invoice copy','No exact match'],
[7,429,'Retry candidate'],[7,400,'Review response'],[7,204,'Success'],
[8,'timeout','Integration timeout'],[9,'late delivery','Draft for review'],[10,'xyz','No suggestion'],[10,'reset password','KB-101 · Restore account access']
]) test(id+' '+input,()=>assert.equal(decide(id,input)[0],expected));
test('strip sample identifiers',()=>assert.equal(decide(8,'token=fake a@example.com')[1],'token=[hidden] [email]'));
test('precision',()=>assert.equal(decide(4,500.001)[0],'Invalid precision'));
