import { LightningElement } from 'lwc';
import { decide, scenarios } from 'c/decisionRules';

export default class ServiceWorkbench extends LightningElement {
    selected = '4';
    sample = scenarios[3][2];
    options = scenarios.map(([label],i)=>({ label, value:String(i+1) }));
    get label() { return scenarios[Number(this.selected)-1][1]; }
    get result() { return decide(Number(this.selected),this.sample); }
    get outcome() { return this.result[0]; }
    get detail() { return this.result[1]; }
    selectLab(event) {
        this.selected = event.detail.value;
        this.sample = scenarios[Number(this.selected)-1][2];
    }
    editSample(event) { this.sample = event.target.value; }
}
