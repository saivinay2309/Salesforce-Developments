import {decide,matchSlot,caseQueue,dealReview} from '../force-app/main/default/lwc/decisionRules/decisionRules.js';
const id=Number(process.argv[2]), v=process.argv[3], n=Number(v);
console.log(JSON.stringify(id<=10?decide(id,v):!v.trim()||!Number.isFinite(n)||n<0||(id===11&&n>=1440)||(id===13&&n>100)?['Check the input','Enter a valid value.']:[[matchSlot,caseQueue,dealReview][id-11](n),'Based on the selected sample value.']));
